import type { CriteriaRequest, PaginatedResult } from "@novacore-ecosystem/frontend-foundation";

import {
  getDeadLetter,
  retryAllDeadLetters,
  retryDeadLetter,
  retryDeadLetters,
  searchDeadLetters,
  type DeadLetterDetailDto,
  type DeadLetterListItemDto,
  type DeadLetterService as DeadLetterServiceKey,
  type RetryDeadLetterResultDto,
  type RetryDeadLettersSummaryDto,
} from "@/services/dead-letter";

export const deadLetterService = {
  async search(
    service: DeadLetterServiceKey,
    request: CriteriaRequest,
  ): Promise<PaginatedResult<DeadLetterListItemDto>> {
    return searchDeadLetters(service, request);
  },
  async getById(service: DeadLetterServiceKey, id: string): Promise<DeadLetterDetailDto> {
    return getDeadLetter(service, id);
  },
  async retryOne(service: DeadLetterServiceKey, id: string): Promise<RetryDeadLetterResultDto> {
    return retryDeadLetter(service, id);
  },
  async retryMany(service: DeadLetterServiceKey, ids: string[]): Promise<RetryDeadLettersSummaryDto> {
    return retryDeadLetters(service, ids);
  },
  async retryAll(service: DeadLetterServiceKey, filter?: CriteriaRequest): Promise<RetryDeadLettersSummaryDto> {
    return retryAllDeadLetters(service, filter);
  },
};
