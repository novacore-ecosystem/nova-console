import type { ApiResponse, CriteriaRequest, PaginatedResult } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "@/services/dead-letter/_base";
import type { DeadLetterListItemDto } from "@/services/dead-letter/types";

/** `POST /{service}/deadletters/search` — real endpoint, `system:messaging-view`. Body is the real `CriteriaRequest` contract; always implicitly scoped to `Status == DeadLetter` server-side. */
export async function searchDeadLetters(
  service: DeadLetterService,
  request: CriteriaRequest,
): Promise<PaginatedResult<DeadLetterListItemDto>> {
  const response = await httpClient.post<ApiResponse<PaginatedResult<DeadLetterListItemDto>>>(
    `${basePath(service)}/search`,
    request,
  );
  return unwrapApiResponse(response);
}
