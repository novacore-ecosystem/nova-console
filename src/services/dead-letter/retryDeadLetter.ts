import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "@/services/dead-letter/_base";
import type { RetryDeadLetterResultDto } from "@/services/dead-letter/types";

/** `POST /{service}/deadletters/{id}/retry` — real endpoint, `system:messaging-requeue`. Requeues one message and republishes it. */
export async function retryDeadLetter(service: DeadLetterService, id: string): Promise<RetryDeadLetterResultDto> {
  const response = await httpClient.post<ApiResponse<RetryDeadLetterResultDto>>(`${basePath(service)}/${id}/retry`);
  return unwrapApiResponse(response);
}
