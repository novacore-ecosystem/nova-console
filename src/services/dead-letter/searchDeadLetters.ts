import type { ApiResponse, CriteriaRequest, PaginatedResult } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { DeadLetterListItemDto } from "./types";

/** `POST /{service}/deadletters/search` — real endpoint, root (the per-service `dead-letters:view` keys). Body is the real `CriteriaRequest` contract; always implicitly scoped to `Status == DeadLetter` server-side. */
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
