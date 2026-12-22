import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { RetryDeadLetterResultDto } from "./types";

/** `POST /{service}/deadletters/{id}/retry` — real endpoint, root (the per-service `dead-letters:manage` keys). Requeues one message and republishes it. */
export async function retryDeadLetter(service: DeadLetterService, id: string): Promise<RetryDeadLetterResultDto> {
  const response = await httpClient.post<ApiResponse<RetryDeadLetterResultDto>>(`${basePath(service)}/${id}/retry`);
  return unwrapApiResponse(response);
}
