import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";

export interface CreateAppInput {
  code: string;
  name: string;
  description?: string | null;
}

/** `POST /tenancy/admin/apps`, `tenant-service:apps:manage`. Code is immutable once created. */
export async function createApp(input: CreateAppInput): Promise<string> {
  const response = await httpClient.post<ApiResponse<string>>(BASE_PATH, input);
  return unwrapApiResponse(response);
}
