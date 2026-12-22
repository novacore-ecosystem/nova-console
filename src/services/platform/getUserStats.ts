import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { UserStatsDto } from "./types";

/** `GET /accounts/admin/users/stats` through the gateway, `account-service:users:view`; counts the current tenant only. */
export async function getUserStats(): Promise<UserStatsDto> {
  const response = await httpClient.get<ApiResponse<UserStatsDto>>("/accounts/admin/users/stats");
  return unwrapApiResponse(response);
}
