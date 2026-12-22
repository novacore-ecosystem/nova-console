import { NotificationEndpoints, type ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `NotificationEndpoints.unreadCount` (`@novacore-ecosystem/frontend-foundation`). */
export async function getUnreadNotificationCount(): Promise<number> {
  const response = await httpClient.get<ApiResponse<number>>(
    NotificationEndpoints.unreadCount.path,
  );
  return unwrapApiResponse(response);
}
