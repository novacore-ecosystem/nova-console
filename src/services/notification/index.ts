export type { NotificationDto, NotificationStatus } from "@/services/notification/types";
export type { NotificationListResult } from "@/services/notification/notification.dev-adapter";
export {
  listNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "@/services/notification/notification.dev-adapter";
