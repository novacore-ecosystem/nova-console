"use client";

import {
  Button,
  ConfirmDialog,
  ContentPanel,
  Input,
  UnavailableState,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { AppRefreshButton } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import type { DeadLetterService } from "@/services/dead-letter";
import { DeadLetterDetailDialog } from "../dead-letter-detail-dialog";
import { DeadLetterTable } from "../dead-letter-table";
import { useDeadLetterPanel } from "./useDeadLetterPanel";

export interface DeadLetterPanelProps {
  service: DeadLetterService;
  onChanged: () => void;
  onTotalKnown: (total: number) => void;
}

export function DeadLetterPanel({ service, onChanged, onTotalKnown }: DeadLetterPanelProps) {
  const { t } = useAppTranslation();
  const canRequeue = usePermissionCheck()(Permissions.Root);
  const panel = useDeadLetterPanel(service, onChanged, onTotalKnown);

  if (panel.isUnavailable)
    return (
      <UnavailableState
        title={t("common.unavailable.title", "Could not load data")}
        description={t("common.unavailable.description", "Try again in a moment.")}
        action={
          <AppRefreshButton
            label={t("common.actions.refresh", "Refresh")}
            cooldownSeconds={5}
            onRefresh={panel.onReload}
          />
        }
      />
    );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          className="w-56"
          value={panel.consumer}
          placeholder={t("deadLetter.search.consumer", "Filter by consumer")}
          onChange={(event) => panel.onConsumerChange(event.target.value)}
        />
        <Input
          className="w-56"
          value={panel.topic}
          placeholder={t("deadLetter.search.topic", "Filter by topic")}
          onChange={(event) => panel.onTopicChange(event.target.value)}
        />
        <div className="ml-auto flex items-center gap-2">
          <AppRefreshButton
            isRefreshing={panel.isFetching}
            cooldownSeconds={3}
            onRefresh={panel.onReload}
          />
          {canRequeue ? (
            <Button
              variant="outline"
              disabled={!panel.hasRows}
              onClick={panel.onOpenRetryAll}
            >
              {t("deadLetter.actions.retryAll", "Retry all matching")}
            </Button>
          ) : null}
        </div>
      </div>

      {panel.lastSummary ? (
        <ContentPanel>
          <div className="flex items-center justify-between gap-4 text-sm">
            <p>
              {t("deadLetter.summary.text", "Retried {{total}}: {{succeeded}} succeeded, {{failed}} failed.", {
                total: panel.lastSummary.requested,
                succeeded: panel.lastSummary.succeeded,
                failed: panel.lastSummary.failed,
              })}
            </p>
            <Button variant="ghost" size="sm" onClick={panel.onDismissSummary}>
              {t("common.actions.dismiss", "Dismiss")}
            </Button>
          </div>
        </ContentPanel>
      ) : null}

      <DeadLetterTable
        deadLetters={panel.rows}
        loading={panel.isLoading}
        pagination={panel.pagination}
        onPaginationChange={panel.onPageChange}
        selectedIds={panel.selectedIds}
        onSelectedIdsChange={panel.onSelectedIdsChange}
        onView={panel.onOpenDetail}
        onRetryOne={panel.onRetryOne}
        isRetryingOne={panel.isRetryingOne}
        bulkActions={
          panel.selectedIds.length > 0 ? (
            <Button size="sm" loading={panel.isRetryingSelected} onClick={panel.onRetrySelected}>
              {t("deadLetter.actions.retrySelected", "Retry {{count}} selected", {
                count: panel.selectedIds.length,
              })}
            </Button>
          ) : undefined
        }
      />

      {panel.retryOneError ? (
        <p role="alert" className="text-sm text-destructive">
          {panel.retryOneError}
        </p>
      ) : null}

      {panel.detailId ? (
        <DeadLetterDetailDialog service={service} id={panel.detailId} onClose={panel.onCloseDetail} />
      ) : null}

      <ConfirmDialog
        open={panel.isRetryAllOpen}
        onOpenChange={panel.onRetryAllOpenChange}
        title={t("deadLetter.retryAll.title", "Retry all matching messages?")}
        description={t(
          "deadLetter.retryAll.description",
          "Retries every dead-lettered message matching the current search/filter, up to 500 at a time. This cannot be undone.",
        )}
        confirmLabel={t("deadLetter.actions.retryAll", "Retry all matching")}
        confirmVariant="destructive"
        loading={panel.isRetryingAll}
        error={panel.retryAllError}
        onConfirm={panel.onConfirmRetryAll}
      />
    </div>
  );
}
