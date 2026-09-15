import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/app/_base";

/** `DELETE /auth/apps/{id}` — real endpoint, `app:manage`. */
export async function deleteApp(id: string): Promise<void> {
  const response = await httpClient.delete<ApiResponse<object>>(`${BASE_PATH}/${id}`);
  unwrapApiResponse(response);
}
