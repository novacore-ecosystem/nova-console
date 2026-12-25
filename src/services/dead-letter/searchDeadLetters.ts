import { httpClient } from "@/shared/lib/api/client";
import { basePath, type DeadLetterService } from "./_base";
import type { DeadLetterPageDto, DeadLetterSearchParams } from "./types";

/** `GET /{service}/deadletters`, a plain body without the API envelope */
export async function searchDeadLetters(
  service: DeadLetterService,
  params: DeadLetterSearchParams,
): Promise<DeadLetterPageDto> {
  return httpClient.get<DeadLetterPageDto>(basePath(service), {
    query: {
      skip: params.skip,
      take: params.take,
      consumerName: params.consumerName || undefined,
      topic: params.topic || undefined,
    },
  });
}
