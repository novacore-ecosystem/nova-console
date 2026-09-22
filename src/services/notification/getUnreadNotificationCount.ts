import { NotificationEndpoints, type ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `NotificationEndpoints.getUnreadCount` (`@novacore/frontend-foundation`). */
export async function getUnreadNotificationCount(): Promise<number> {
  const response = await httpClient.get<ApiResponse<{ unreadCount: number }>>(
    NotificationEndpoints.getUnreadCount.path,
  );
  return unwrapApiResponse(response).unreadCount;
}
