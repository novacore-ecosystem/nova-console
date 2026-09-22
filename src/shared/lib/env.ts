/** Local gateway origin, used only when the server-only `API_BASE_URL` is unset outside production. */
const DEV_GATEWAY_ORIGIN = "http://localhost:5000";

/**
 * Backend gateway origin (no path) from the server-only `API_BASE_URL`, read at call time so it
 * follows the runtime environment. Server code only — the browser reaches the backend through the
 * `/api/*` proxy and never sees this value. Empty when unconfigured in production.
 */
export function serverApiOrigin(): string {
  const configured = process.env.API_BASE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");
  return process.env.NODE_ENV === "production" ? "" : DEV_GATEWAY_ORIGIN;
}

/**
 * SignalR hubs are WebSocket endpoints, which a Next.js server cannot proxy, so the browser connects
 * to the gateway directly — the one place a backend origin is browser-visible. Set the
 * `NEXT_PUBLIC_*_HUB_URL` per environment (inlined at build time); the fallback only serves local dev.
 */
function hubUrl(configured: string | undefined, path: string): string {
  if (configured) return configured;
  return process.env.NODE_ENV === "production" ? "" : `${DEV_GATEWAY_ORIGIN}${path}`;
}

export const env = {
  /** Browser: the same-origin `/api` proxy. Server: the gateway directly (server-to-server, no self-hop). */
  apiBaseUrl: typeof window === "undefined" ? `${serverApiOrigin()}/api` : "/api",
  /**
   * The Root TenantClient's public key (X-Tenant-Client-Key header, see
   * docs/reference/domain-mapping.md). Identifies "this is the Root console," not a
   * user credential — TenantClient.PublicKey is generated server-side, never
   * user-supplied, and has no rotation flow yet. Still deployment config, not a
   * per-user secret; safe to embed client-side.
   */
  rootClientKey: process.env.NEXT_PUBLIC_ROOT_CLIENT_KEY ?? "",
  /**
   * The App's stable Code (sent as the `X-App-Key` login header, see Auth's
   * `LoginHandler`/`IAppCollectionCache`) — NOT the App's Guid `Id`. Optional/nullable:
   * leave unset until an App is actually registered for this console; login then omits
   * the header entirely, matching pre-App-feature behavior.
   */
  appCode: process.env.NEXT_PUBLIC_APP_CODE || null,
  /**
   * Notification service `GlobalHub` SignalR endpoint, via the gateway's `/ws/v1/notification/`
   * route (which strips that prefix and forwards `/hubs/global`). Auth rides the same `AccessToken`
   * cookie as REST (`withCredentials`), so this origin must be able to receive that cookie.
   */
  notificationHubUrl: hubUrl(
    process.env.NEXT_PUBLIC_NOTIFICATION_HUB_URL,
    "/ws/v1/notification/hubs/global",
  ),
} as const;
