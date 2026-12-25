/** One dead-lettered message in a list */
export interface DeadLetterListItemDto {
  id: string;
  messageId: string;
  consumerName: string;
  topic: string;
  retryCount: number;
  createdAt: string;
  lastRetryAt: string | null;
  lastError: string | null;
}

/** A page of dead letters; total counts every match */
export interface DeadLetterPageDto {
  items: DeadLetterListItemDto[];
  total: number;
}

/** Total of every dead letter of a service */
export interface DeadLetterCountDto {
  total: number;
}

export interface DeadLetterSearchParams {
  skip: number;
  take: number;
  consumerName?: string;
  topic?: string;
}

/** One manual retry of a message */
export interface DeadLetterRetryHistoryEntryDto {
  id: string;
  inboxMessageId: string;
  messageId: string;
  consumerName: string;
  topic: string;
  retryNumber: number;
  startedAt: string;
  finishedAt: string | null;
  durationMs: number | null;
  operator: string | null;
  result: string;
  exception: string | null;
}

export interface DeadLetterMessageDto extends DeadLetterListItemDto {
  payload: string;
  headersJson: string;
  status: string | number;
  tenantId: string | null;
  appId: string | null;
  processedAt: string | null;
  nextRetryAt: string | null;
}

export interface DeadLetterDetailDto {
  message: DeadLetterMessageDto;
  retryHistory: DeadLetterRetryHistoryEntryDto[];
}

export interface RetryDeadLetterResultDto {
  inboxMessageId: string;
  outcome: string;
  error: string | null;
}

export interface RetryDeadLettersSkipDto {
  id: string;
  reason: string;
}

export interface RetryDeadLettersSummaryDto {
  requested: number;
  succeeded: number;
  failed: number;
  skipped: RetryDeadLettersSkipDto[];
}

export interface RetryAllFilterDto {
  consumerName?: string;
  topic?: string;
}
