"use client";

import type { ReactNode } from "react";
import { Button, DataTable, type DataTableColumn, type DataTablePaginationState, type DataTableSortState, RelativeTime } from "@novacore-ecosystem/frontend-next-shadcn";
import { Permissions } from "@/shared/authorization/permissions";

import { useAppTranslation, useLocale } from "@/shared/i18n";
import { usePermissionCheck } from "@/features/auth";
import type { DeadLetterListItemDto } from "@/services/dead-letter";

export interface DeadLetterTableProps {
  deadLetters: DeadLetterListItemDto[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  pagination?: DataTablePaginationState;
  onPaginationChange?: (pagination: DataTablePaginationState) => void;
  sorting?: DataTableSortState;
  onSortingChange?: (sort: DataTableSortState | undefined) => void;
  selectedIds: string[];
  onSelectedIdsChange: (ids: string[]) => void;
  onView: (id: string) => void;
  onRetryOne: (id: string) => void;
  isRetryingOne: boolean;
  bulkActions?: ReactNode;
}

export function DeadLetterTable({
  deadLetters,
  loading,
  error,
  onRetry,
  pagination,
  onPaginationChange,
  sorting,
  onSortingChange,
  selectedIds,
  onSelectedIdsChange,
  onView,
  onRetryOne,
  isRetryingOne,
  bulkActions,
}: DeadLetterTableProps) {
  const { t } = useAppTranslation();
  const { locale } = useLocale();
  const checkPermission = usePermissionCheck();
  const canRequeue = checkPermission(Permissions.System.MessagingRequeue);

  const columns: DataTableColumn<DeadLetterListItemDto>[] = [
    { id: "consumerName", header: t("deadLetter.table.consumer", "Consumer"), sortable: true },
    { id: "topic", header: t("deadLetter.table.topic", "Topic"), sortable: true },
    { id: "retryCount", header: t("deadLetter.table.retryCount", "Retries"), sortable: true },
    {
      id: "createdAt",
      header: t("deadLetter.table.createdAt", "Created"),
      sortable: true,
      cell: (row) => <RelativeTime date={row.createdAt} mode="relative" locale={locale} />,
    },
    {
      id: "lastRetryAt",
      header: t("deadLetter.table.lastRetryAt", "Last retry"),
      cell: (row) =>
        row.lastRetryAt ? (
          <RelativeTime date={row.lastRetryAt} mode="relative" locale={locale} />
        ) : (
          <span className="text-muted-foreground">—</span>
        ),
    },
    {
      id: "lastError",
      header: t("deadLetter.table.lastError", "Last error"),
      cell: (row) =>
        row.lastError ? (
          <span className="block max-w-xs truncate text-destructive" title={row.lastError}>
            {row.lastError}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        ),
    },
    {
      id: "actions",
      header: "",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => onView(row.id)}>
            {t("common.actions.view", "View")}
          </Button>
          {canRequeue ? (
            <Button variant="ghost" size="sm" loading={isRetryingOne} onClick={() => onRetryOne(row.id)}>
              {t("deadLetter.actions.retry", "Retry")}
            </Button>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <DataTable
      data={deadLetters}
      columns={columns}
      getRowId={(row) => row.id}
      loading={loading}
      error={error ? t("deadLetter.list.loadError", "Failed to load dead letters.") : undefined}
      onRetry={onRetry}
      emptyMessage={t("deadLetter.list.empty", "No dead-lettered messages found.")}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      sorting={sorting}
      onSortingChange={onSortingChange}
      selectable={canRequeue}
      selectedRowIds={selectedIds}
      onSelectedRowIdsChange={onSelectedIdsChange}
      bulkActions={bulkActions}
    />
  );
}
