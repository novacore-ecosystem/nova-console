import type { InfiniteData } from "@tanstack/react-query";

import type { CursorPage, NotificationDto } from "@/services/notification";

export type NotificationPages = InfiniteData<CursorPage<NotificationDto>>;

export function containsNotification(data: NotificationPages, id: string): boolean {
  return data.pages.some((page) => page.items.some((item) => item.id === id));
}

/**
 * Newest-first list flattened across pages, first occurrence per id wins — guards against the same
 * row arriving via a push and again via a page fetch (or a tampered/expired cursor restarting at the
 * first page, which the backend treats as "no cursor").
 */
export function flattenNotifications(data: NotificationPages | undefined): NotificationDto[] {
  if (!data) return [];
  const seen = new Set<string>();
  const items: NotificationDto[] = [];
  for (const page of data.pages) {
    for (const item of page.items) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      items.push(item);
    }
  }
  return items;
}

/** Adds a pushed notification to the head of the first page; a no-op when already loaded. Cursors are untouched, so the load-more position is unaffected. */
export function prependNotification(
  data: NotificationPages,
  notification: NotificationDto,
): NotificationPages {
  if (containsNotification(data, notification.id)) return data;
  const [first, ...rest] = data.pages;
  if (!first) return data;
  return { ...data, pages: [{ ...first, items: [notification, ...first.items] }, ...rest] };
}

export function markNotificationRead(data: NotificationPages, id: string): NotificationPages {
  return {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      items: page.items.map((item) =>
        item.id === id && item.status === "unread" ? { ...item, status: "read" as const } : item,
      ),
    })),
  };
}

export function isUnreadInCache(data: NotificationPages, id: string): boolean {
  return data.pages.some((page) =>
    page.items.some((item) => item.id === id && item.status === "unread"),
  );
}
