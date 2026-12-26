"use client";

import type { ReactNode } from "react";
import {
  Button,
  DataTable,
  RelativeTime,
  type DataTableColumn,
  type DataTablePaginationState,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { useAppTranslation, useLocale } from "@/shared/i18n";
import type { DeadLetterListItemDto } from "@/services/dead-letter";

export interface DeadLetterTableProps {
  deadLetters: DeadLetterListItemDto[];
  loading: boolean;
  pagination?: DataTablePaginationState;
  onPaginationChange?: (pagination: DataTablePaginationState) => void;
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
  pagination,
  onPaginationChange,
  selectedIds,
  onSelectedIdsChange,
  onView,
  onRetryOne,
  isRetryingOne,
  bulkActions,
}: DeadLetterTableProps) {
  const { t } = useAppTranslation();
  const { locale } = useLocale();
  const canRequeue = usePermissionCheck()(Permissions.Root);

  const columns: DataTableColumn<DeadLetterListItemDto>[] = [
    {
      id: "consumerName",
      header: t("deadLetter.table.consumer", "Consumer"),
      className: "whitespace-nowrap",
    },
    {
      id: "topic",
      header: t("deadLetter.table.topic", "Topic"),
      className: "whitespace-nowrap",
    },
    {
      id: "retryCount",
      header: t("deadLetter.table.retryCount", "Retries"),
      className: "whitespace-nowrap",
    },
    {
      id: "createdAt",
      header: t("deadLetter.table.createdAt", "Created"),
      className: "whitespace-nowrap",
      cell: (row) => <RelativeTime date={row.createdAt} mode="relative" locale={locale} />,
    },
    {
      id: "lastRetryAt",
      header: t("deadLetter.table.lastRetryAt", "Last retry"),
      className: "whitespace-nowrap",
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
      className: "min-w-48",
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
      className: "whitespace-nowrap",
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
      emptyMessage={t("deadLetter.list.empty", "No dead-lettered messages found.")}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      selectable={canRequeue}
      selectedRowIds={selectedIds}
      onSelectedRowIdsChange={onSelectedIdsChange}
      bulkActions={bulkActions}
    />
  );
}
