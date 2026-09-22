import { NotificationEndpoints, type ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `NotificationEndpoints.markAsRead` (`@novacore/frontend-foundation`) — the backend has no bulk mark-all-read endpoint. */
export async function markNotificationAsRead(notificationId: string): Promise<void> {
  const response = await httpClient.post<ApiResponse<object>>(
    NotificationEndpoints.markAsRead.path.replace(":id", notificationId),
  );
  unwrapApiResponse(response);
}
