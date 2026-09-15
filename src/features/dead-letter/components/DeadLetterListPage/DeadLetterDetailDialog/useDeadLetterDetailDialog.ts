"use client";

import { useDeadLetterQuery, useRetryDeadLetterMutation } from "@/features/dead-letter/api/dead-letter.queries";
import type { DeadLetterService } from "@/services/dead-letter";

/** Pretty-prints a raw JSON string; falls back to the original text if it doesn't parse. */
function prettyPrint(raw: string): string {
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return raw;
  }
}

export function useDeadLetterDetailDialog(service: DeadLetterService, id: string) {
  const detailQuery = useDeadLetterQuery(service, id);
  const retryMutation = useRetryDeadLetterMutation(service);

  const detail = detailQuery.data;

  return {
    detail,
    isLoading: detailQuery.isLoading,
    isError: detailQuery.isError,
    payloadText: detail ? prettyPrint(detail.payload) : "",
    headersText: detail ? prettyPrint(detail.headersJson) : "",
    retry: () => retryMutation.mutate(id),
    isRetrying: retryMutation.isPending,
    retryError: retryMutation.error instanceof Error ? retryMutation.error.message : null,
  };
}
