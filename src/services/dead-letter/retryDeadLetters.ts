import { httpClient } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { RetryDeadLettersSummaryDto } from "./types";

/** `POST /{service}/deadletters/retry` for the given ids */
export async function retryDeadLetters(
  service: DeadLetterService,
  ids: string[],
): Promise<RetryDeadLettersSummaryDto> {
  return httpClient.post<RetryDeadLettersSummaryDto>(`${basePath(service)}/retry`, { ids });
}
