import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/notification/_base";

/** `POST /user-notifications/{id}/read` — the backend has no bulk mark-all-read endpoint. */
export async function markNotificationAsRead(notificationId: string): Promise<void> {
  const response = await httpClient.post<ApiResponse<object>>(
    `${BASE_PATH}/${notificationId}/read`,
  );
  unwrapApiResponse(response);
}
