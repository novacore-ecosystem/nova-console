import { NotificationEndpoints, type ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { NOTIFICATIONS_PATH } from "./_base";
import {
  mapNotificationSummary,
  type RawNotificationSummary,
} from "./notification.mappers";
import type { CursorPage, NotificationDto } from "./types";

/**
 * `NotificationEndpoints.list` (`@novacore-ecosystem/frontend-foundation`) — newest first; pass the previous
 * page's `nextCursor` (omit for the first page). Uses `httpClient.get` + this app's own
 * `unwrapApiResponse`/mapper (not `httpClient.execute`): the backend's `status`/`priority` enums
 * arrive as ordinals or names depending on serializer config, which `NotificationSummary`'s typed
 * `execute()` contract doesn't model — `notification.mappers.ts` tolerates both defensively.
 */
export async function listMyNotifications(params: {
  cursor: string | null;
  limit: number;
}): Promise<CursorPage<NotificationDto>> {
  const response = await httpClient.get<ApiResponse<CursorPage<RawNotificationSummary>>>(
    `${NOTIFICATIONS_PATH}${NotificationEndpoints.list.path}`,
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
