import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { DeadLetterDetailDto } from "./types";

/** `GET /{service}/deadletters/{id}` — real endpoint, root (the per-service `dead-letters:view` keys). Full detail including payload/headers/retry history. */
export async function getDeadLetter(service: DeadLetterService, id: string): Promise<DeadLetterDetailDto> {
  const response = await httpClient.get<ApiResponse<DeadLetterDetailDto>>(`${basePath(service)}/${id}`);
  return unwrapApiResponse(response);
}
