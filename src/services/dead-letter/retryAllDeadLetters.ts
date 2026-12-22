import { httpClient } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { RetryAllFilterDto, RetryDeadLettersSummaryDto } from "./types";

/** `POST /{service}/deadletters/retry-all`, capped at 500 messages by the service */
export async function retryAllDeadLetters(
  service: DeadLetterService,
  filter?: RetryAllFilterDto,
): Promise<RetryDeadLettersSummaryDto> {
  return httpClient.post<RetryDeadLettersSummaryDto>(`${basePath(service)}/retry-all`, filter ?? {});
}
