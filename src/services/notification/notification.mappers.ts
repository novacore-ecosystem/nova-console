import type { RawNotificationPush } from "@/shared/lib/realtime";
import type {
  NotificationDto,
  NotificationPriority,
  NotificationStatus,
} from "@/services/notification/types";

/** Notification.Domain enums, by ordinal — the API may send ordinals or names depending on serializer config, so both are accepted. */
const STATUS_BY_ORDINAL: Record<number, NotificationStatus> = {
  1: "unread",
  2: "read",
  3: "archived",
};
const PRIORITY_BY_ORDINAL: Record<number, NotificationPriority> = {
  1: "low",
  2: "normal",
  3: "high",
  4: "urgent",
};

function mapEnum<T extends string>(raw: unknown, byOrdinal: Record<number, T>, fallback: T): T {
  if (typeof raw === "number") return byOrdinal[raw] ?? fallback;
  if (typeof raw === "string") {
    const name = raw.toLowerCase();
    return Object.values<T>(byOrdinal).find((value) => value === name) ?? fallback;
  }
  return fallback;
}

export interface RawNotificationSummary {
  id: string;
  category: string;
  type: string;
  title: string;
  body?: string;
  priority: unknown;
  status: unknown;
  createdAt: string;
}

export function mapNotificationSummary(raw: RawNotificationSummary): NotificationDto {
  return {
    id: raw.id,
    category: raw.category,
    type: raw.type,
    title: raw.title,
    body: raw.body ?? "",
    priority: mapEnum(raw.priority, PRIORITY_BY_ORDINAL, "normal"),
    status: mapEnum(raw.status, STATUS_BY_ORDINAL, "unread"),
    createdAt: raw.createdAt,
  };
}

/**
 * A push is only a usable list entry when it carries the persisted row's id (the SignalR channel
 * sender pushes id-less dispatches that have no Notification Center row) — those return `null`
 * and the caller falls back to refetching.
 */
export function mapNotificationPush(raw: RawNotificationPush): NotificationDto | null {
  if (!raw.id) return null;
  return {
    id: raw.id,
    category: raw.category,
    type: raw.type,
    title: raw.title,
    body: raw.content ?? "",
    priority: mapEnum(raw.priority, PRIORITY_BY_ORDINAL, "normal"),
    status: mapEnum(raw.status, STATUS_BY_ORDINAL, "unread"),
    createdAt: raw.createdAt ?? new Date().toISOString(),
  };
}
