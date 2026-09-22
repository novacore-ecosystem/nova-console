import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/notification/_base";

/** `GET /user-notifications/me/unread-count` */
export async function getUnreadNotificationCount(): Promise<number> {
  const response = await httpClient.get<ApiResponse<{ unreadCount: number }>>(
    `${BASE_PATH}/me/unread-count`,
  );
  return unwrapApiResponse(response).unreadCount;
}
