import type { QueryClient } from "@tanstack/react-query";

import { mapNotificationPush } from "@/services/notification";
import type { RawNotificationPush } from "@/shared/lib/realtime";
import { notificationKeys } from "@/features/notification/api/notification.queries";
import {
  prependNotification,
  type NotificationPages,
} from "@/features/notification/notification.cache";

/**
 * Folds one `ReceiveNotification` push into the query cache. Works whether or not the panel was ever
 * opened: with a loaded list it prepends (deduped by id) and bumps the badge only for a genuinely new
 * unread row; without one it just refreshes the badge. An id-less push has no list row to insert, so
 * both caches are refetched instead.
 */
export function applyNotificationPush(
  queryClient: QueryClient,
  userId: string,
  raw: RawNotificationPush,
): void {
  const listKey = notificationKeys.list(userId);
  const countKey = notificationKeys.unreadCount(userId);
  const notification = mapNotificationPush(raw);

  if (!notification) {
    void queryClient.invalidateQueries({ queryKey: notificationKeys.user(userId) });
    return;
  }

  const list = queryClient.getQueryData<NotificationPages>(listKey);
  if (!list) {
    void queryClient.invalidateQueries({ queryKey: countKey });
    return;
  }

  const next = prependNotification(list, notification);
  if (next === list) return;

  queryClient.setQueryData(listKey, next);
  if (notification.status !== "unread") return;

  const count = queryClient.getQueryData<number>(countKey);
  if (count === undefined) void queryClient.invalidateQueries({ queryKey: countKey });
  else queryClient.setQueryData(countKey, count + 1);
}

/** After a connection outage (pushes were lost): refetch instead of trusting local state. */
export function resyncNotifications(queryClient: QueryClient, userId: string): void {
  void queryClient.invalidateQueries({ queryKey: notificationKeys.user(userId) });
}
