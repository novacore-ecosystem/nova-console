import { httpClient } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { DeadLetterDetailDto } from "./types";

/** `GET /{service}/deadletters/{id}` with payload, headers and retry history */
export async function getDeadLetter(service: DeadLetterService, id: string): Promise<DeadLetterDetailDto> {
  return httpClient.get<DeadLetterDetailDto>(`${basePath(service)}/${id}`);
}
