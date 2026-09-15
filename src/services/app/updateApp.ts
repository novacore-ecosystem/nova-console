import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/app/_base";

export interface UpdateAppInput {
  name: string;
  isActive: boolean;
}

/** `PUT /auth/apps/{id}` — real endpoint, `app:manage`. Whole-resource; no `code` field — it's immutable. */
export async function updateApp(id: string, input: UpdateAppInput): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(`${BASE_PATH}/${id}`, input);
  unwrapApiResponse(response);
}
