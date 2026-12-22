import { NotificationEndpoints, type ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `NotificationEndpoints.markRead` (`@novacore-ecosystem/frontend-foundation`) — the backend has no bulk mark-all-read endpoint. */
export async function markNotificationAsRead(notificationId: string): Promise<void> {
  const response = await httpClient.post<ApiResponse<object>>(
    NotificationEndpoints.markRead.path.replace(":id", notificationId),
  );
  unwrapApiResponse(response);
}
