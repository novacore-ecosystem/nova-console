import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createNotificationHub,
  type HubTransport,
  type RawNotificationPush,
} from "@/shared/lib/realtime/notification-hub";

type LifecycleEvent = "reconnecting" | "reconnected" | "disconnected";

class FakeTransport implements HubTransport {
  connect = vi.fn<() => Promise<void>>(() => Promise.resolve());
  disconnect = vi.fn<() => Promise<void>>(() => Promise.resolve());
  private pushHandlers = new Set<(payload: never) => void>();
  private lifecycle = new Map<LifecycleEvent, Set<() => void>>();

  subscribe<TPayload>(_event: string, handler: (payload: TPayload) => void) {
    this.pushHandlers.add(handler as (payload: never) => void);
    return () => void this.pushHandlers.delete(handler as (payload: never) => void);
  }

  on(event: LifecycleEvent, handler: () => void) {
    const set = this.lifecycle.get(event) ?? new Set();
    set.add(handler);
    this.lifecycle.set(event, set);
    return () => void set.delete(handler);
  }

  push(payload: RawNotificationPush) {
    for (const handler of this.pushHandlers) (handler as (p: RawNotificationPush) => void)(payload);
  }

  emit(event: LifecycleEvent) {
    for (const handler of this.lifecycle.get(event) ?? []) handler();
  }

  get listenerCount() {
    return (
      this.pushHandlers.size + [...this.lifecycle.values()].reduce((sum, set) => sum + set.size, 0)
    );
  }
}

const notification = (id: string): RawNotificationPush => ({
  id,
  userId: "u1",
  category: "c",
  type: "t",
  title: id,
});

/** Lets already-resolved promise chains run without advancing timers. */
const flush = () => vi.advanceTimersByTimeAsync(0);

describe("notification hub", () => {
  let transports: FakeTransport[];
  let refreshSession: ReturnType<typeof vi.fn<() => Promise<void>>>;
  let isAuthError: ReturnType<typeof vi.fn<(error: unknown) => boolean>>;

  function build() {
    return createNotificationHub({
      createTransport: () => {
        const transport = new FakeTransport();
        transports.push(transport);
        return transport;
      },
      refreshSession,
      isAuthError,
      retryDelaysMs: [100, 200],
    });
  }

  beforeEach(() => {
    vi.useFakeTimers();
    transports = [];
    refreshSession = vi.fn(() => Promise.resolve());
    isAuthError = vi.fn(() => false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("opens exactly one connection no matter how often start is called", async () => {
    const hub = build();
    hub.start();
    hub.start();
    hub.start();
    await flush();

    expect(transports).toHaveLength(1);
    expect(transports[0]?.connect).toHaveBeenCalledTimes(1);
    expect(hub.getStatus()).toBe("connected");
  });

  it("never opens a connection when stopped in the same tick it was started (StrictMode remount)", async () => {
    const hub = build();
    hub.start();
    await hub.stop();
    hub.start();
    await flush();

    expect(transports).toHaveLength(2);
    expect(transports[0]?.connect).not.toHaveBeenCalled();
    expect(transports[1]?.connect).toHaveBeenCalledTimes(1);
    expect(hub.getStatus()).toBe("connected");
  });

  it("delivers a push to each registered handler once, and not after unsubscribing", async () => {
    const hub = build();
    const handler = vi.fn();
    hub.onNotification(handler);
    const off = hub.onNotification(handler);
    hub.start();
    await flush();

    transports[0]?.push(notification("a"));
    expect(handler).toHaveBeenCalledTimes(1);

    off();
    transports[0]?.push(notification("b"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("stop disconnects, detaches every transport listener and returns to idle", async () => {
    const hub = build();
    hub.start();
    await flush();
    const transport = transports[0] as FakeTransport;

    await hub.stop();

    expect(transport.disconnect).toHaveBeenCalledTimes(1);
    expect(transport.listenerCount).toBe(0);
    expect(hub.getStatus()).toBe("idle");
  });

  it("uses a fresh connection after stop (user switch) without leaking the old one's events", async () => {
    const hub = build();
    const handler = vi.fn();
    hub.onNotification(handler);
    hub.start();
    await flush();
    await hub.stop();
    hub.start();
    await flush();

    expect(transports).toHaveLength(2);
    transports[0]?.push(notification("stale"));
    transports[1]?.push(notification("fresh"));
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith(expect.objectContaining({ id: "fresh" }));
  });

  it("ignores a connect that finishes after stop", async () => {
    let resolveConnect: () => void = () => undefined;
    const hub = createNotificationHub({
      createTransport: () => {
        const transport = new FakeTransport();
        transport.connect.mockImplementation(
          () => new Promise<void>((resolve) => (resolveConnect = resolve)),
        );
        transports.push(transport);
        return transport;
      },
      refreshSession,
      isAuthError,
    });
    hub.start();
    await hub.stop();
    resolveConnect();
    await flush();

    expect(hub.getStatus()).toBe("idle");
  });

  it("asks consumers to resync after SignalR's automatic reconnect succeeds", async () => {
    const hub = build();
    const resync = vi.fn();
    hub.onResync(resync);
    hub.start();
    await flush();
    expect(resync).not.toHaveBeenCalled();

    transports[0]?.emit("reconnecting");
    expect(hub.getStatus()).toBe("reconnecting");
    transports[0]?.emit("reconnected");

    expect(hub.getStatus()).toBe("connected");
    expect(resync).toHaveBeenCalledTimes(1);
  });

  it("refreshes the session then reconnects (with backoff) once the transport gives up", async () => {
    const hub = build();
    const resync = vi.fn();
    hub.onResync(resync);
    hub.start();
    await flush();

    transports[0]?.emit("disconnected");
    expect(hub.getStatus()).toBe("offline");
    expect(refreshSession).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(100);
    expect(refreshSession).toHaveBeenCalledTimes(1);
    expect(transports[0]?.connect).toHaveBeenCalledTimes(2);
    expect(hub.getStatus()).toBe("connected");
    expect(resync).toHaveBeenCalledTimes(1);
  });

  it("keeps retrying with increasing delay when the first connect fails", async () => {
    const hub = build();
    hub.start();
    await flush();
    const transport = transports[0] as FakeTransport;
    transport.connect
      .mockRejectedValueOnce(new Error("down"))
      .mockRejectedValueOnce(new Error("down"));
    transport.emit("disconnected");

    await vi.advanceTimersByTimeAsync(100);
    expect(transport.connect).toHaveBeenCalledTimes(2);
    expect(hub.getStatus()).toBe("offline");

    await vi.advanceTimersByTimeAsync(199);
    expect(transport.connect).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1);
    expect(transport.connect).toHaveBeenCalledTimes(3);
    expect(hub.getStatus()).toBe("offline");

    // The delay list is exhausted, so the last delay repeats until a connect succeeds.
    await vi.advanceTimersByTimeAsync(200);
    expect(transport.connect).toHaveBeenCalledTimes(4);
    expect(hub.getStatus()).toBe("connected");
  });

  it("stops retrying when the session refresh is rejected as unauthenticated", async () => {
    refreshSession.mockRejectedValue(new Error("401"));
    isAuthError.mockReturnValue(true);
    const hub = build();
    hub.start();
    await flush();
    const transport = transports[0] as FakeTransport;

    transport.emit("disconnected");
    await vi.advanceTimersByTimeAsync(10_000);

    expect(refreshSession).toHaveBeenCalledTimes(1);
    expect(transport.connect).toHaveBeenCalledTimes(1);
    expect(hub.getStatus()).toBe("offline");
  });

  it("cancels a pending retry when stopped", async () => {
    const hub = build();
    hub.start();
    await flush();
    transports[0]?.emit("disconnected");
    await hub.stop();
    await vi.advanceTimersByTimeAsync(10_000);

    expect(refreshSession).not.toHaveBeenCalled();
  });
});
