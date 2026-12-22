import { httpClient } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { RetryDeadLetterResultDto } from "./types";

/** `POST /{service}/deadletters/{id}/retry` */
export async function retryDeadLetter(service: DeadLetterService, id: string): Promise<RetryDeadLetterResultDto> {
  return httpClient.post<RetryDeadLetterResultDto>(`${basePath(service)}/${id}/retry`);
}
