export type NotificationStatus = "read" | "unread";

/** Mirrors `@novacore/frontend-next-shadcn`'s `NotificationItem` — kept as our own DTO (not a re-export) since a real backend contract, once one exists, may not line up field-for-field. */
export interface NotificationDto {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  status: NotificationStatus;
  category?: string;
}
