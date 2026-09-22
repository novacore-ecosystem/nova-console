import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/notification/_base";
import {
  mapNotificationSummary,
  type RawNotificationSummary,
} from "@/services/notification/notification.mappers";
import type { CursorPage, NotificationDto } from "@/services/notification/types";

/** `GET /user-notifications/me` — newest first; pass the previous page's `nextCursor` (omit for the first page). */
export async function listMyNotifications(params: {
  cursor: string | null;
  limit: number;
}): Promise<CursorPage<NotificationDto>> {
  const response = await httpClient.get<ApiResponse<CursorPage<RawNotificationSummary>>>(
    `${BASE_PATH}/me`,
    {
      query: { cursor: params.cursor ?? undefined, limit: params.limit },
    },
  );
  const page = unwrapApiResponse(response);
  return {
    items: page.items.map(mapNotificationSummary),
    nextCursor: page.nextCursor,
    hasMore: page.hasMore,
  };
}
