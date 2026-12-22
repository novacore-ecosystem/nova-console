import Link from "next/link";
import { DataTable, RelativeTime, type DataTableColumn, type DataTablePaginationState, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation, useLocale } from "@/shared/i18n";
import { AppActions } from "./components/app-actions";
import type { AppSummaryDto } from "@/services/app";

export interface AppTableProps {
  apps: AppSummaryDto[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  pagination?: DataTablePaginationState;
  onPaginationChange?: (pagination: DataTablePaginationState) => void;
}

export function AppTable({ apps, loading, error, onRetry, pagination, onPaginationChange }: AppTableProps) {
  const { t } = useAppTranslation();
  const { locale } = useLocale();

  const columns: DataTableColumn<AppSummaryDto>[] = [
    { id: "code", header: t("app.table.code", "Code") },
    {
      id: "name",
      header: t("app.table.name", "Name"),
      cell: (app) => (
        <Link href={`/apps/${app.id}`} className="font-medium underline-offset-4 hover:underline">
          {app.name}
        </Link>
      ),
    },
    {
      id: "status",
      header: t("app.table.status", "Status"),
      cell: (app) =>
        app.isActive ? (
          <StatusBadge label={t("app.status.active", "Active")} tone="success" />
        ) : (
          <StatusBadge label={t("app.status.inactive", "Inactive")} tone="neutral" />
        ),
    },
    {
      id: "kind",
      header: t("app.table.kind", "Type"),
      cell: (app) =>
        app.isSystem ? (
          <StatusBadge label={t("app.kind.system", "System")} tone="info" />
        ) : (
          <span className="text-muted-foreground">{t("app.kind.custom", "Custom")}</span>
        ),
    },
    {
      id: "createdAt",
      header: t("app.table.createdAt", "Created"),
      cell: (app) => <RelativeTime date={app.createdAt} mode="absolute" locale={locale} />,
    },
    {
      id: "actions",
      header: "",
      cell: (app) => <AppActions app={app} />,
    },
  ];

  return (
    <DataTable
      data={apps}
      columns={columns}
      getRowId={(app) => app.id}
      loading={loading}
      error={error ? t("app.list.loadError", "Failed to load applications.") : undefined}
      onRetry={onRetry}
      emptyMessage={t("app.list.empty", "No applications found.")}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
    />
  );
}
