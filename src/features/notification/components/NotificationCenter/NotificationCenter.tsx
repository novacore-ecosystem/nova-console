"use client";

import { NotificationBell, type NotificationItem } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useNotificationCenter } from "@/features/notification/components/NotificationCenter/useNotificationCenter";

export function NotificationCenter({ userId }: { userId: string }) {
  const { t } = useAppTranslation();
  const center = useNotificationCenter(userId);

  const items: NotificationItem[] = center.items.map((notification) => ({
    id: notification.id,
    title: notification.title,
    description: notification.body || undefined,
    createdAt: notification.createdAt,
    status: notification.status === "unread" ? "unread" : "read",
    category: notification.category,
  }));

  const markAsRead = (item: NotificationItem) => {
    const notification = center.items.find((candidate) => candidate.id === item.id);
    if (notification) center.markAsRead(notification);
  };

  return (
    <NotificationBell
      items={items}
      open={center.open}
      onOpenChange={center.setOpen}
      unreadCount={center.unreadCount}
      loading={center.isLoading}
      error={center.isError ? t("notification.loadError", "Could not load notifications.") : null}
      onRetry={center.retry}
      hasMore={center.hasMore}
      loadingMore={center.isLoadingMore}
      onLoadMore={center.loadMore}
      onSelect={markAsRead}
      onMarkAsRead={markAsRead}
    />
  );
}
