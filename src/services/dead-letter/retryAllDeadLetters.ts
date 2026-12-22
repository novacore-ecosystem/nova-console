import type { ApiResponse, CriteriaRequest } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "@/services/dead-letter/_base";
import type { RetryDeadLettersSummaryDto } from "@/services/dead-letter/types";

/** `POST /{service}/deadletters/retry-all` — real endpoint, `system:messaging-requeue`. Retries every row matching an optional filter, capped at 500 server-side. */
export async function retryAllDeadLetters(
  service: DeadLetterService,
  filter?: CriteriaRequest,
): Promise<RetryDeadLettersSummaryDto> {
  const response = await httpClient.post<ApiResponse<RetryDeadLettersSummaryDto>>(
    `${basePath(service)}/retry-all`,
    filter,
  );
  return unwrapApiResponse(response);
}
