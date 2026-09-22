"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { singleFlight } from "@/shared/lib/async/single-flight";
import {
  useMarkNotificationAsReadMutation,
  useNotificationListQuery,
  useUnreadNotificationCountQuery,
} from "@/features/notification/api/notification.queries";
import { flattenNotifications } from "@/features/notification/notification.cache";
import type { NotificationDto } from "@/services/notification";

export function useNotificationCenter(userId: string) {
  const [open, setOpen] = useState(false);
  const list = useNotificationListQuery(userId, open);
  const unread = useUnreadNotificationCountQuery(userId);
  const markAsReadMutation = useMarkNotificationAsReadMutation(userId);

  const items = useMemo(() => flattenNotifications(list.data), [list.data]);
  const { hasNextPage, isFetching, fetchNextPage } = list;

  const fetchNextPageRef = useRef(fetchNextPage);
  useEffect(() => {
    fetchNextPageRef.current = fetchNextPage;
  }, [fetchNextPage]);
  // One cursor request at a time: the guard closes the gap before React re-renders `isFetching`.
  const guardedFetchNextPage = useMemo(() => singleFlight(() => fetchNextPageRef.current()), []);

  const loadMore = useCallback(() => {
    if (!hasNextPage || isFetching) return;
    guardedFetchNextPage();
  }, [hasNextPage, isFetching, guardedFetchNextPage]);

  const { mutate: markRead } = markAsReadMutation;
  const markAsRead = useCallback(
    (notification: NotificationDto) => {
      if (notification.status === "unread") markRead(notification.id);
    },
    [markRead],
  );

  return {
    open,
    setOpen,
    items,
    unreadCount: unread.data ?? 0,
    // Only a failed *first* load replaces the list with an error; a failed next page keeps what's loaded and leaves "Load more" as the retry.
    isLoading: list.isPending,
    isError: list.isError && items.length === 0,
    hasMore: hasNextPage,
    isLoadingMore: list.isFetchingNextPage,
    loadMore,
    markAsRead,
    retry: () => void list.refetch(),
  };
}
