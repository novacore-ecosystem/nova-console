"use client";

import { useEffect, useState } from "react";
import { useDebouncedValue } from "@novacore-ecosystem/frontend-next-shadcn";

import {
  useDeadLettersQuery,
  useRetryAllDeadLettersMutation,
  useRetryDeadLetterMutation,
  useRetryDeadLettersMutation,
} from "@/features/dead-letter/api/dead-letter.queries";
import type { DeadLetterService, RetryDeadLettersSummaryDto } from "@/services/dead-letter";
import { useErrorText } from "@/shared/i18n";

const PAGE_SIZE = 20;

export function useDeadLetterPanel(
  service: DeadLetterService,
  onChanged: () => void,
  onTotalKnown: (total: number) => void,
) {
  const errorText = useErrorText();
  const [consumer, setConsumer] = useState("");
  const [topic, setTopic] = useState("");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [lastSummary, setLastSummary] = useState<RetryDeadLettersSummaryDto | null>(null);
  const [isRetryAllOpen, setRetryAllOpen] = useState(false);

  const consumerTerm = useDebouncedValue(consumer, 300);
  const topicTerm = useDebouncedValue(topic, 300);

  useEffect(() => {
    setPage(1);
    setSelectedIds([]);
  }, [consumerTerm, topicTerm]);

  const query = useDeadLettersQuery(service, {
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    consumerName: consumerTerm.trim() || undefined,
    topic: topicTerm.trim() || undefined,
  });

  const knownTotal = query.data?.total;
  useEffect(() => {
    if (knownTotal !== undefined) onTotalKnown(knownTotal);
  }, [knownTotal, onTotalKnown]);

  const retryOne = useRetryDeadLetterMutation(service);
  const retryMany = useRetryDeadLettersMutation(service);
  const retryAll = useRetryAllDeadLettersMutation(service);

  async function onRetryOne(id: string) {
    setLastSummary(null);
    await retryOne.mutateAsync(id);
    onChanged();
  }

  async function onRetrySelected() {
    if (selectedIds.length === 0) return;

    const summary = await retryMany.mutateAsync(selectedIds);
    setLastSummary(summary);
    setSelectedIds([]);
    onChanged();
  }

  async function onConfirmRetryAll() {
    const summary = await retryAll.mutateAsync({
      consumerName: consumerTerm.trim() || undefined,
      topic: topicTerm.trim() || undefined,
    });
    setLastSummary(summary);
    setRetryAllOpen(false);
    onChanged();
  }

  const total = query.data?.total ?? 0;

  return {
    consumer,
    onConsumerChange: setConsumer,
    topic,
    onTopicChange: setTopic,
    rows: query.data?.items ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isUnavailable: query.isError && !query.data,
    onReload: () => void query.refetch(),
    pagination: { pageNumber: page, pageSize: PAGE_SIZE, totalRows: total },
    onPageChange: (next: { pageNumber: number }) => setPage(next.pageNumber),
    selectedIds,
    onSelectedIdsChange: setSelectedIds,
    onRetryOne,
    isRetryingOne: retryOne.isPending,
    retryOneError: errorText(retryOne.error),
    onRetrySelected,
    isRetryingSelected: retryMany.isPending,
    isRetryAllOpen,
    onOpenRetryAll: () => setRetryAllOpen(true),
    onRetryAllOpenChange: setRetryAllOpen,
    onConfirmRetryAll,
    isRetryingAll: retryAll.isPending,
    retryAllError: errorText(retryAll.error),
    hasRows: total > 0,
    lastSummary,
    onDismissSummary: () => setLastSummary(null),
    detailId,
    onOpenDetail: setDetailId,
    onCloseDetail: () => setDetailId(null),
  };
}
