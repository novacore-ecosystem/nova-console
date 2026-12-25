import { httpClient } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { DeadLetterCountDto } from "./types";

/** `GET /{service}/deadletters/count`, the total of every dead letter, no filter */
export async function countDeadLetters(service: DeadLetterService): Promise<number> {
  const result = await httpClient.get<DeadLetterCountDto>(`${basePath(service)}/count`);
  return result.total;
}
