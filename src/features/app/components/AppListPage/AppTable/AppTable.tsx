import Link from "next/link";
import { DataTable, type DataTableColumn, type DataTablePaginationState, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { AppActions } from "@/features/app/components/AppListPage/AppActions";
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
