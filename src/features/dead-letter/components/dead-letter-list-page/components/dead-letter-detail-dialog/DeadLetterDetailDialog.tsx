"use client";

import { Permissions } from "@/shared/authorization/permissions";
import {
  Button,
  DataTable,
  type DataTableColumn,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  LoadingState,
  RelativeTime,
  Textarea,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation, useLocale } from "@/shared/i18n";
import { usePermissionCheck } from "@/features/auth";
import { useDeadLetterDetailDialog } from "./useDeadLetterDetailDialog";
import type { DeadLetterRetryHistoryEntryDto, DeadLetterService } from "@/services/dead-letter";

export interface DeadLetterDetailDialogProps {
  service: DeadLetterService;
  id: string;
  onClose: () => void;
}

export function DeadLetterDetailDialog({ service, id, onClose }: DeadLetterDetailDialogProps) {
  const { t } = useAppTranslation();
  const { locale } = useLocale();
  const checkPermission = usePermissionCheck();
  const canRequeue = checkPermission(Permissions.Root);
  const { detail, isLoading, isError, payloadText, headersText, retry, isRetrying, retryError } =
    useDeadLetterDetailDialog(service, id);

  const historyColumns: DataTableColumn<DeadLetterRetryHistoryEntryDto>[] = [
    {
      id: "retryNumber",
      header: t("deadLetter.detail.retryNumber", "#"),
      className: "whitespace-nowrap",
    },
    {
      id: "result",
      header: t("deadLetter.detail.result", "Result"),
      className: "whitespace-nowrap",
    },
    {
      id: "startedAt",
      header: t("deadLetter.detail.startedAt", "Started"),
      className: "whitespace-nowrap",
      cell: (row) => <RelativeTime date={row.startedAt} mode="relative" locale={locale} />,
    },
    {
      id: "operator",
      header: t("deadLetter.detail.operator", "Operator"),
      className: "whitespace-nowrap",
      cell: (row) => row.operator ?? "—",
    },
    {
      id: "exception",
      header: t("deadLetter.detail.exception", "Error"),
      cell: (row) =>
        row.exception ? (
          <span className="block whitespace-pre-wrap break-words text-destructive">
            {row.exception}
          </span>
        ) : (
          "—"
        ),
    },
  ];

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("deadLetter.detail.title", "Dead-lettered message")}</DialogTitle>
        </DialogHeader>

        {isLoading ? <LoadingState /> : null}
        {isError || !detail ? (
          isLoading ? null : (
            <p role="alert" className="text-sm text-destructive">
              {t("deadLetter.detail.loadError", "Failed to load this message.")}
            </p>
          )
        ) : (
          <div className="grid gap-4">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">{t("deadLetter.table.consumer", "Consumer")}</dt>
                <dd>{detail.message.consumerName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t("deadLetter.table.topic", "Topic")}</dt>
                <dd>{detail.message.topic}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t("deadLetter.table.retryCount", "Retries")}</dt>
                <dd>{detail.message.retryCount}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t("deadLetter.table.createdAt", "Created")}</dt>
                <dd>
                  <RelativeTime date={detail.message.createdAt} mode="absolute" locale={locale} />
                </dd>
              </div>
            </dl>

            {detail.message.lastError ? (
              <div>
                <p className="mb-1 text-sm font-medium">{t("deadLetter.table.lastError", "Last error")}</p>
                <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-md border border-destructive/30 bg-destructive/5 p-3 font-mono text-xs text-destructive">
                  {detail.message.lastError}
                </pre>
              </div>
            ) : null}

            <div>
              <p className="mb-1 text-sm font-medium">{t("deadLetter.detail.payload", "Payload")}</p>
              <Textarea readOnly value={payloadText} rows={8} className="font-mono text-xs" spellCheck={false} />
            </div>
            <div>
              <p className="mb-1 text-sm font-medium">{t("deadLetter.detail.headers", "Headers")}</p>
              <Textarea readOnly value={headersText} rows={4} className="font-mono text-xs" spellCheck={false} />
            </div>

            {detail.retryHistory.length > 0 ? (
              <div>
                <p className="mb-1 text-sm font-medium">{t("deadLetter.detail.retryHistory", "Retry history")}</p>
                <DataTable
                  data={detail.retryHistory}
                  columns={historyColumns}
                  getRowId={(row) => row.id}
                  loading={false}
                />
              </div>
            ) : null}

            {retryError ? (
              <p role="alert" className="text-sm text-destructive">
                {retryError}
              </p>
            ) : null}

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={onClose}>
                {t("common.actions.close", "Close")}
              </Button>
              {canRequeue ? (
                <Button loading={isRetrying} onClick={retry}>
                  {t("deadLetter.actions.retry", "Retry")}
                </Button>
              ) : null}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
