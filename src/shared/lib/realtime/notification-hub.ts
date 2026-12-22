export type HubStatus = "idle" | "connecting" | "connected" | "reconnecting" | "offline";

/** The slice of `RealtimeClient` (`@novacore-ecosystem/frontend-foundation`) the manager needs — narrow so tests can fake it. */
export interface HubTransport {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  subscribe<TPayload>(eventName: string, handler: (payload: TPayload) => void): () => void;
  on(event: "reconnecting" | "reconnected" | "disconnected", handler: () => void): () => void;
}

export interface NotificationHubOptions {
  createTransport: () => HubTransport;
  /** Re-issues the session cookies; the hub only checks auth at handshake, so a drop after the 15-minute access token expired must refresh before reconnecting. */
  refreshSession: () => Promise<void>;
  /** True when a refresh failed because the session is gone (no point retrying until the user logs in again). */
  isAuthError: (error: unknown) => boolean;
  retryDelaysMs?: readonly number[];
}

const HUB_EVENT_RECEIVE_NOTIFICATION = "ReceiveNotification";
const DEFAULT_RETRY_DELAYS_MS = [1_000, 2_000, 5_000, 10_000, 30_000] as const;

/** Wire shape of `NotificationDto` (Notification.Application) as pushed by `ReceiveNotification`. Enums arrive as ordinals or names depending on serializer config, so they stay `unknown` here. */
export interface RawNotificationPush {
  id?: string | null;
  userId: string;
  category: string;
  type: string;
  title: string;
  content?: string;
  metadata?: string;
  priority?: unknown;
  status?: unknown;
  createdAt?: string | null;
  expiredAt?: string | null;
}

/**
 * One SignalR connection to `GlobalHub` for the whole authenticated session. `start()` is
 * idempotent (a second call while running is a no-op — never a second socket), `stop()` fully tears
 * down, and the single `ReceiveNotification` subscription on the transport fans out to a `Set` of
 * handlers, so a re-registered handler can never fire twice.
 */
export function createNotificationHub(options: NotificationHubOptions) {
  const retryDelays = options.retryDelaysMs ?? DEFAULT_RETRY_DELAYS_MS;

  let transport: HubTransport | null = null;
  let teardown: (() => void)[] = [];
  let generation = 0;
  let status: HubStatus = "idle";
  let retryAttempt = 0;
  let retryTimer: ReturnType<typeof setTimeout> | null = null;

  const notificationHandlers = new Set<(notification: RawNotificationPush) => void>();
  const statusListeners = new Set<(status: HubStatus) => void>();
  const resyncListeners = new Set<() => void>();

  function setStatus(next: HubStatus) {
    if (status === next) return;
    status = next;
    for (const listener of statusListeners) listener(next);
  }

  function emitResync() {
    for (const listener of resyncListeners) listener();
  }

  function clearRetryTimer() {
    if (retryTimer !== null) clearTimeout(retryTimer);
    retryTimer = null;
  }

  function isCurrent(gen: number): boolean {
    return gen === generation && transport !== null;
  }

  async function connect(gen: number, afterOutage: boolean) {
    // Yield once so a synchronous stop() (React StrictMode's mount → unmount → mount) cancels this
    // attempt before any network I/O, instead of aborting a half-open negotiation.
    await Promise.resolve();
    const current = transport;
    if (!current || !isCurrent(gen)) return;

    setStatus(afterOutage ? "reconnecting" : "connecting");
    try {
      await current.connect();
    } catch {
      if (isCurrent(gen)) scheduleRetry(gen);
      return;
    }
    if (!isCurrent(gen)) return;

    retryAttempt = 0;
    setStatus("connected");
    // A dropped connection misses pushes; consumers refetch instead of trusting local state.
    if (afterOutage) emitResync();
  }

  function scheduleRetry(gen: number) {
    setStatus("offline");
    const delay = retryDelays[Math.min(retryAttempt, retryDelays.length - 1)] ?? 0;
    retryAttempt += 1;
    clearRetryTimer();
    retryTimer = setTimeout(() => {
      retryTimer = null;
      void retry(gen);
    }, delay);
  }

  async function retry(gen: number) {
    if (!isCurrent(gen)) return;
    try {
      await options.refreshSession();
    } catch (error) {
      if (!isCurrent(gen)) return;
      if (options.isAuthError(error)) {
        setStatus("offline");
        return;
      }
      scheduleRetry(gen);
      return;
    }
    if (isCurrent(gen)) await connect(gen, true);
  }

  function start() {
    if (transport) return;

    const gen = ++generation;
    const created = options.createTransport();
    transport = created;
    retryAttempt = 0;

    teardown = [
      created.subscribe<RawNotificationPush>(HUB_EVENT_RECEIVE_NOTIFICATION, (payload) => {
        for (const handler of notificationHandlers) handler(payload);
      }),
      created.on("reconnecting", () => {
        if (isCurrent(gen)) setStatus("reconnecting");
      }),
      created.on("reconnected", () => {
        if (!isCurrent(gen)) return;
        setStatus("connected");
        emitResync();
      }),
      // Fires once SignalR's own automatic reconnect gave up (or the server closed the socket).
      created.on("disconnected", () => {
        if (isCurrent(gen)) scheduleRetry(gen);
      }),
    ];

    void connect(gen, false);
  }

  async function stop() {
    generation += 1;
    clearRetryTimer();
    for (const off of teardown) off();
    teardown = [];

    const stopped = transport;
    transport = null;
    setStatus("idle");
    await stopped?.disconnect().catch(() => undefined);
  }

  return {
    start,
    stop,
    getStatus: () => status,
    onNotification(handler: (notification: RawNotificationPush) => void) {
      notificationHandlers.add(handler);
      return () => void notificationHandlers.delete(handler);
    },
    onStatusChange(listener: (status: HubStatus) => void) {
      statusListeners.add(listener);
      return () => void statusListeners.delete(listener);
    },
    /** Fires after a connection outage ends — pushes sent meanwhile were lost, so refetch. */
    onResync(listener: () => void) {
      resyncListeners.add(listener);
      return () => void resyncListeners.delete(listener);
    },
  };
}

export type NotificationHub = ReturnType<typeof createNotificationHub>;
