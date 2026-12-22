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

/** Number of dead letters of a service, read as a page of one row */
export async function countDeadLetters(service: DeadLetterService): Promise<number> {
  const page = await searchDeadLetters(service, { skip: 0, take: 1 });
  return page.total;
}
