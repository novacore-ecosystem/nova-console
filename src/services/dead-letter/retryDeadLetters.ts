import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { RetryDeadLettersSummaryDto } from "./types";

/** `POST /{service}/deadletters/retry` — real endpoint, root (the per-service `dead-letters:manage` keys). Retries a caller-supplied set of dead-lettered messages. */
export async function retryDeadLetters(
  service: DeadLetterService,
  ids: string[],
): Promise<RetryDeadLettersSummaryDto> {
  const response = await httpClient.post<ApiResponse<RetryDeadLettersSummaryDto>>(`${basePath(service)}/retry`, {
    ids,
  });
  return unwrapApiResponse(response);
}
