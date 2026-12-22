"use client";

import { useEffect, useState } from "react";
import {
  buildCriteriaRequest,
  type CriteriaFilter,
  type CriteriaSort,
} from "@novacore-ecosystem/frontend-foundation";
import { fromPaginatedResult, useDebouncedValue, type DataTablePaginationState, type DataTableSortState } from "@novacore-ecosystem/frontend-next-shadcn";

import {
  useDeadLettersQuery,
  useRetryAllDeadLettersMutation,
  useRetryDeadLetterMutation,
  useRetryDeadLettersMutation,
} from "@/features/dead-letter/api/dead-letter.queries";
import { DEAD_LETTER_SERVICES, type DeadLetterService, type RetryDeadLettersSummaryDto } from "@/services/dead-letter";
import { useErrorText } from "@/shared/i18n";

const PAGE_SIZE = 20;

export function useDeadLetterListPage() {
  const errorText = useErrorText();
  const [service, setService] = useState<DeadLetterService>(DEAD_LETTER_SERVICES[0]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<CriteriaFilter[]>([]);
  const [sorts, setSorts] = useState<CriteriaSort[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [lastSummary, setLastSummary] = useState<RetryDeadLettersSummaryDto | null>(null);
  const [isRetryAllConfirmOpen, setRetryAllConfirmOpen] = useState(false);

  const debouncedSearch = useDebouncedValue(search, 300);

  useEffect(() => {
    setPage(1);
    setSelectedIds([]);
  }, [service, debouncedSearch, filters, sorts]);

  const criteriaRequest = buildCriteriaRequest({
    keyword: debouncedSearch || undefined,
    filters,
    sorts,
    page,
    pageSize: PAGE_SIZE,
  });

  const deadLettersQuery = useDeadLettersQuery(service, criteriaRequest);
  const { data, pagination } = deadLettersQuery.data
    ? fromPaginatedResult(deadLettersQuery.data)
    : { data: [], pagination: undefined };

  const retryOneMutation = useRetryDeadLetterMutation(service);
  const retryManyMutation = useRetryDeadLettersMutation(service);
  const retryAllMutation = useRetryAllDeadLettersMutation(service);

  const quickSort: DataTableSortState | undefined =
    sorts.length === 1 ? { columnId: sorts[0]!.field, direction: sorts[0]!.direction } : undefined;

  function onQuickSortChange(next: DataTableSortState | undefined) {
    setSorts(next ? [{ field: next.columnId, direction: next.direction }] : []);
  }

  async function retryOne(id: string) {
    setLastSummary(null);
    await retryOneMutation.mutateAsync(id);
  }

  async function retrySelected() {
    if (selectedIds.length === 0) return;
    const summary = await retryManyMutation.mutateAsync(selectedIds);
    setLastSummary(summary);
    setSelectedIds([]);
  }

  async function confirmRetryAll() {
    const summary = await retryAllMutation.mutateAsync(
      filters.length > 0 || sorts.length > 0 || debouncedSearch
        ? { keyword: debouncedSearch || undefined, filters, sorts }
        : undefined,
    );
    setLastSummary(summary);
    setRetryAllConfirmOpen(false);
  }

  return {
    service,
    setService,
    search,
    setSearch,
    isFetching: deadLettersQuery.isFetching,
    isLoading: deadLettersQuery.isLoading,
    isError: deadLettersQuery.isError,
    refetch: deadLettersQuery.refetch,
    deadLetters: data,
    pagination,
    onPaginationChange: (next: DataTablePaginationState) => setPage(next.pageNumber),
    filters,
    setFilters,
    sorts,
    setSorts,
    quickSort,
    onQuickSortChange,
    selectedIds,
    setSelectedIds,
    retryOne,
    isRetryingOne: retryOneMutation.isPending,
    retryOneError: errorText(retryOneMutation.error),
    retrySelected,
    isRetryingSelected: retryManyMutation.isPending,
    isRetryAllConfirmOpen,
    openRetryAllConfirm: () => setRetryAllConfirmOpen(true),
    setRetryAllConfirmOpen,
    confirmRetryAll,
    isRetryingAll: retryAllMutation.isPending,
    retryAllError: errorText(retryAllMutation.error),
    lastSummary,
    dismissSummary: () => setLastSummary(null),
    detailId,
    openDetail: setDetailId,
    closeDetail: () => setDetailId(null),
  };
}
