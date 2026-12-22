"use client";

import { Permissions } from "@/shared/authorization/permissions";
import { AdminBreadcrumb, Button, ConfirmDialog, ContentPanel, HowTo, PageContainer, PageHeader } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { usePermissionCheck } from "@/features/auth";
import { DeadLetterDetailDialog } from "@/features/dead-letter/components/DeadLetterListPage/DeadLetterDetailDialog";
import { DeadLetterFilters } from "@/features/dead-letter/components/DeadLetterListPage/DeadLetterFilters";
import { DeadLetterTable } from "@/features/dead-letter/components/DeadLetterListPage/DeadLetterTable";
import { useDeadLetterListPage } from "@/features/dead-letter/components/DeadLetterListPage/useDeadLetterListPage";

export function DeadLetterListPage() {
  const { t } = useAppTranslation();
  const checkPermission = usePermissionCheck();
  const canRequeue = checkPermission(Permissions.System.MessagingRequeue);
  const {
    service,
    setService,
    search,
    setSearch,
    isFetching,
    isLoading,
    isError,
    refetch,
    deadLetters,
    pagination,
    onPaginationChange,
    filters,
    setFilters,
    sorts,
    setSorts,
    quickSort,
    onQuickSortChange,
    selectedIds,
    setSelectedIds,
    retryOne,
    isRetryingOne,
    retryOneError,
    retrySelected,
    isRetryingSelected,
    isRetryAllConfirmOpen,
    openRetryAllConfirm,
    setRetryAllConfirmOpen,
    confirmRetryAll,
    isRetryingAll,
    retryAllError,
    lastSummary,
    dismissSummary,
    detailId,
    openDetail,
    closeDetail,
  } = useDeadLetterListPage();

  return (
    <PageContainer>
      <PageHeader
        title={t("deadLetter.list.title", "Dead Letters")}
        description={t(
          "deadLetter.list.description",
          "Inspect and requeue messages that failed processing across every backend service.",
        )}
        breadcrumb={<AdminBreadcrumb items={[{ label: t("deadLetter.list.title", "Dead Letters") }]} />}
        actions={
          canRequeue ? (
            <Button variant="outline" onClick={openRetryAllConfirm}>
              {t("deadLetter.actions.retryAll", "Retry all matching")}
            </Button>
          ) : undefined
        }
      />

      {lastSummary ? (
        <ContentPanel className="mb-2">
          <div className="flex items-center justify-between gap-4 text-sm">
            <p>
              {t(
                "deadLetter.summary.text",
                `Retried ${lastSummary.totalEligible}: ${lastSummary.succeeded} succeeded, ${lastSummary.failed} failed.`,
                { total: lastSummary.totalEligible, succeeded: lastSummary.succeeded, failed: lastSummary.failed },
              )}
              {lastSummary.skipped.length > 0
                ? ` ${t("deadLetter.summary.skipped", `${lastSummary.skipped.length} skipped: ${lastSummary.skipped.map((s) => s.reason).join(", ")}`, { count: lastSummary.skipped.length, reasons: lastSummary.skipped.map((s) => s.reason).join(", ") })}`
                : null}
            </p>
            <Button variant="ghost" size="sm" onClick={dismissSummary}>
              {t("common.actions.dismiss", "Dismiss")}
            </Button>
          </div>
        </ContentPanel>
      ) : null}

      <DeadLetterFilters
        className="mb-2"
        service={service}
        onServiceChange={setService}
        search={search}
        onSearchChange={setSearch}
        isFetching={isFetching}
        filters={filters}
        onFiltersChange={setFilters}
        sorts={sorts}
        onSortsChange={setSorts}
      />

      <DeadLetterTable
        deadLetters={deadLetters}
        loading={isLoading}
        error={isError}
        onRetry={() => refetch()}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
        sorting={quickSort}
        onSortingChange={onQuickSortChange}
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelectedIds}
        onView={openDetail}
        onRetryOne={retryOne}
        isRetryingOne={isRetryingOne}
        bulkActions={
          selectedIds.length > 0 ? (
            <Button size="sm" loading={isRetryingSelected} onClick={retrySelected}>
              {t("deadLetter.actions.retrySelected", `Retry ${selectedIds.length} selected`, {
                count: selectedIds.length,
              })}
            </Button>
          ) : undefined
        }
      />

      {retryOneError ? (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {retryOneError}
        </p>
      ) : null}

      <HowTo title={t("deadLetter.list.howToTitle", "Managing dead letters")}>
        {t(
          "deadLetter.list.howToBody",
          "Pick a service, then search or filter to narrow down failed messages. Retry re-publishes a message through its normal pipeline — its outcome (succeeded or failed again) is only known once it's reprocessed, so recheck the list afterward.",
        )}
      </HowTo>

      {detailId ? <DeadLetterDetailDialog service={service} id={detailId} onClose={closeDetail} /> : null}

      <ConfirmDialog
        open={isRetryAllConfirmOpen}
        onOpenChange={setRetryAllConfirmOpen}
        title={t("deadLetter.retryAll.title", "Retry all matching messages?")}
        description={t(
          "deadLetter.retryAll.description",
          "Retries every dead-lettered message matching the current search/filter, up to 500 at a time. This cannot be undone.",
        )}
        confirmLabel={t("deadLetter.actions.retryAll", "Retry all matching")}
        confirmVariant="destructive"
        loading={isRetryingAll}
        error={retryAllError}
        onConfirm={confirmRetryAll}
      />
    </PageContainer>
  );
}
