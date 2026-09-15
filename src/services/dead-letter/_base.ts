/**
 * The 10 backend services that mount the generic `BuildingBlock.Web` dead-letter
 * management endpoints (`AddDeadLetterManagement()` — confirmed by source audit; `content`
 * and `chat` do not). Matches the gateway's `Gateway:Services:{Key}:Path` prefixes exactly
 * (lowercase, e.g. `/api/order/`).
 */
export const DEAD_LETTER_SERVICES = [
  "audit",
  "auth",
  "inventory",
  "notification",
  "order",
  "payment",
  "product",
  "promotion",
  "shipping",
  "user",
] as const;

export type DeadLetterService = (typeof DEAD_LETTER_SERVICES)[number];

export function basePath(service: DeadLetterService): string {
  return `/${service}/deadletters`;
}
