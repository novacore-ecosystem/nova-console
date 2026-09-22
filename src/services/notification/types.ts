export type NotificationStatus = "unread" | "read" | "archived";
export type NotificationPriority = "low" | "normal" | "high" | "urgent";

/** One Notification Center entry — the same shape whether it came from `GET /me` or a `ReceiveNotification` push. */
export interface NotificationDto {
  id: string;
  category: string;
  type: string;
  title: string;
  body: string;
  priority: NotificationPriority;
  status: NotificationStatus;
  createdAt: string;
}

/** Wire shape of `CursorPaginatedResult<T>` (BuildingBlock.Application). */
export interface CursorPage<T> {
  items: T[];
  nextCursor: string | null;
  hasMore: boolean;
}
