"use client";

import {
  infiniteQueryOptions,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getUnreadNotificationCount,
  listMyNotifications,
  markNotificationAsRead,
} from "@/services/notification";
import {
  isUnreadInCache,
  markNotificationRead,
  type NotificationPages,
} from "@/features/notification/notification.cache";

export const NOTIFICATION_PAGE_SIZE = 15;

/** Scoped by user id so a different account logging in on the same tab can never see the previous account's cache. */
export const notificationKeys = {
  all: ["notification"] as const,
  user: (userId: string) => [...notificationKeys.all, userId] as const,
  list: (userId: string) => [...notificationKeys.user(userId), "list"] as const,
  unreadCount: (userId: string) => [...notificationKeys.user(userId), "unread-count"] as const,
};

/** First request sends `cursor = null`; each next one sends the previous page's `nextCursor`, and stops when `hasMore` is false. */
export function notificationListOptions(userId: string) {
  return infiniteQueryOptions({
    queryKey: notificationKeys.list(userId),
    queryFn: ({ pageParam }) =>
      listMyNotifications({ cursor: pageParam, limit: NOTIFICATION_PAGE_SIZE }),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextCursor : undefined),
  });
}

/** `enabled` follows the panel: the list is only fetched once someone opens it (the badge has its own count query). */
export function useNotificationListQuery(userId: string, enabled: boolean) {
  return useInfiniteQuery({ ...notificationListOptions(userId), enabled });
}

export function useUnreadNotificationCountQuery(userId: string) {
  return useQuery({
    queryKey: notificationKeys.unreadCount(userId),
    queryFn: getUnreadNotificationCount,
  });
}

/** Optimistic: flips the row and the badge immediately, rolls both back if the request fails. */
export function useMarkNotificationAsReadMutation(userId: string) {
  const queryClient = useQueryClient();
  const listKey = notificationKeys.list(userId);
  const countKey = notificationKeys.unreadCount(userId);

  return useMutation({
    mutationFn: (notificationId: string) => markNotificationAsRead(notificationId),
    onMutate: async (notificationId) => {
      await queryClient.cancelQueries({ queryKey: listKey });
      await queryClient.cancelQueries({ queryKey: countKey });

      const previousList = queryClient.getQueryData<NotificationPages>(listKey);
      const previousCount = queryClient.getQueryData<number>(countKey);
      const wasUnread = previousList ? isUnreadInCache(previousList, notificationId) : false;

      if (previousList)
        queryClient.setQueryData(listKey, markNotificationRead(previousList, notificationId));
      if (wasUnread && previousCount !== undefined) {
        queryClient.setQueryData(countKey, Math.max(0, previousCount - 1));
      }

      return { previousList, previousCount };
    },
    onError: (_error, _id, context) => {
      if (context?.previousList) queryClient.setQueryData(listKey, context.previousList);
      if (context?.previousCount !== undefined)
        queryClient.setQueryData(countKey, context.previousCount);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: countKey }),
  });
}
