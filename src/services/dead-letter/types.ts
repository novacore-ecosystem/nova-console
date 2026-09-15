/**
 * Mirrors `NovaCore.BuildingBlock.Application.Abstractions.Outbox.InboxMessageStatus`
 * (`Pending = 0, Retrying = 1, Processed = 2, DeadLetter = 3`) — serialized as a plain
 * number (no `JsonStringEnumConverter` configured backend-side). Every row returned by
 * `searchDeadLetters` is implicitly `DeadLetter` (the search is always scoped to that
 * status server-side), so this is typed but not rendered as a distinguishing column.
 */
export type InboxMessageStatus = number;

/** Mirrors `DeadLetterListItemResponse` — row-level projection, no Payload/HeadersJson. */
export interface DeadLetterListItemDto {
  id: string;
  messageId: string;
  consumerName: string;
  topic: string;
  status: InboxMessageStatus;
  retryCount: number;
  createdAt: string;
  lastRetryAt: string | null;
  lastError: string | null;
}

/** Mirrors `InboxRetryHistoryEntry` — one append-only row per manually-triggered retry attempt. */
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
  /** Mirrors `InboxRetryHistoryResult`: `Retrying | Succeeded | FailedAgain | Cancelled`. */
  result: string;
  exception: string | null;
}

/** Mirrors `DeadLetterDetailResponse` — full detail including the raw payload/headers. */
export interface DeadLetterDetailDto extends DeadLetterListItemDto {
  payload: string;
  headersJson: string;
  processedAt: string | null;
  nextRetryAt: string | null;
  retryHistory: DeadLetterRetryHistoryEntryDto[];
}

/** Mirrors `RetryDeadLetterResponse` — the single-row retry result. */
export interface RetryDeadLetterResultDto {
  id: string;
  outcome: string;
}

/** Mirrors `RetryDeadLettersSkip`. */
export interface RetryDeadLettersSkipDto {
  id: string;
  reason: string;
}

/** Mirrors `RetryDeadLettersSummary` — returned by both the "retry selected" and "retry all" endpoints. */
export interface RetryDeadLettersSummaryDto {
  totalEligible: number;
  succeeded: number;
  failed: number;
  skipped: RetryDeadLettersSkipDto[];
}
