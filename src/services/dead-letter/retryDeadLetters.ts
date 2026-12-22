import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "@/services/dead-letter/_base";
import type { RetryDeadLettersSummaryDto } from "@/services/dead-letter/types";

/** `POST /{service}/deadletters/retry` — real endpoint, `system:messaging-requeue`. Retries a caller-supplied set of dead-lettered messages. */
export async function retryDeadLetters(
  service: DeadLetterService,
  ids: string[],
): Promise<RetryDeadLettersSummaryDto> {
  const response = await httpClient.post<ApiResponse<RetryDeadLettersSummaryDto>>(`${basePath(service)}/retry`, {
    ids,
  });
  return unwrapApiResponse(response);
}
