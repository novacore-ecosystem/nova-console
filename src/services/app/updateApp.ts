import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";

export interface UpdateAppInput {
  name: string;
  description?: string | null;
  isActive: boolean;
}

/** `PUT /tenancy/admin/apps/{id}`, `tenant-service:apps:manage`. Whole resource; the code never changes. */
export async function updateApp(id: string, input: UpdateAppInput): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(`${BASE_PATH}/${id}`, input);
  unwrapApiResponse(response);
}
