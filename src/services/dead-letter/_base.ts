/**
 * Services that mount the shared dead-letter endpoints. `path` is the gateway
 * prefix of the service (`/api/<path>`), `key` is the stable tab id
 */
export const DEAD_LETTER_SERVICES = [
  { key: "tenant", path: "tenancy" },
  { key: "account", path: "accounts" },
  { key: "audit", path: "audit" },
  { key: "chat", path: "chat" },
  { key: "content", path: "content" },
  { key: "inventory", path: "inventory" },
  { key: "notification", path: "notifications" },
  { key: "product", path: "product" },
] as const;

export type DeadLetterService = (typeof DEAD_LETTER_SERVICES)[number]["key"];

export function basePath(service: DeadLetterService): string {
  const found = DEAD_LETTER_SERVICES.find((x) => x.key === service);
  return `/${found?.path ?? service}/deadletters`;
}
