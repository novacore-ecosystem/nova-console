import { listNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "@/services/notification";

export const notificationService = {
  list: () => listNotifications(),
  markAsRead: (id: string) => markNotificationAsRead(id),
  markAllAsRead: () => markAllNotificationsAsRead(),
};
