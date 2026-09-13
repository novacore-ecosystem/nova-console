import type { NotificationDto } from "@/services/notification/types";

/**
 * DEV ADAPTER — isolated by design, same pattern as `services/subscription/subscription.dev-adapter.ts`
 * and `services/tenant-permission/tenant-permission.dev-adapter.ts`. There is no Notification
 * backend at all (domain model or API) yet — this backs `NotificationBell`
 * (`@novacore/frontend-next-shadcn/notifications`) in `AdminShell`'s header with in-memory mock data
 * so the module isn't left as a dead import. MUST be replaced with real service calls (and, most
 * likely, a real-time transport — see the shared package's own docs/notifications.md, which notes
 * this is inherently application/backend-specific) once the backend exists.
 */

const now = Date.now();
const minutesAgo = (minutes: number) => new Date(now - minutes * 60_000).toISOString();

let notifications: NotificationDto[] = [
  {
    id: "notif-1",
    title: "New tenant created",
    description: "Acme Corp was onboarded and is awaiting permission scope setup.",
    createdAt: minutesAgo(12),
    status: "unread",
    category: "tenant",
  },
  {
    id: "notif-2",
    title: "Subscription package updated",
    description: "The Enterprise package's tag list changed.",
    createdAt: minutesAgo(48),
    status: "unread",
    category: "subscription",
  },
  {
    id: "notif-3",
    title: "Tenant permission scope changed",
    description: "Globex Inc.'s granted permissions were updated.",
    createdAt: minutesAgo(130),
    status: "unread",
    category: "tenant-permission",
  },
  {
    id: "notif-4",
    title: "Weekly digest ready",
    description: "5 tenants onboarded, 2 packages updated this week.",
    createdAt: minutesAgo(720),
    status: "read",
    category: "system",
  },
  {
    id: "notif-5",
    title: "Tenant archived",
    description: "Initech was archived by an administrator.",
    createdAt: minutesAgo(1500),
    status: "read",
    category: "tenant",
  },
];

export interface NotificationListResult {
  items: NotificationDto[];
  unreadCount: number;
}

export async function listNotifications(): Promise<NotificationListResult> {
  return { items: notifications, unreadCount: notifications.filter((item) => item.status === "unread").length };
}

export async function markNotificationAsRead(id: string): Promise<void> {
  notifications = notifications.map((item) => (item.id === id ? { ...item, status: "read" } : item));
}

export async function markAllNotificationsAsRead(): Promise<void> {
  notifications = notifications.map((item) => (item.status === "unread" ? { ...item, status: "read" } : item));
}
