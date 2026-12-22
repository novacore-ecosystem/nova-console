"use client";

import Link from "next/link";
import { Button, EmptyState, ErrorState, PageSection, SkeletonList, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantAppsPanel } from "@/features/tenant/components/TenantDetailPage/TenantAppsPanel/useTenantAppsPanel";
import type { TenantAppStatus } from "@/services/tenant-app";

const TONES = { Active: "success", Suspended: "warning", Revoked: "neutral" } as const;

export function TenantAppsPanel({ tenantId }: { tenantId: string }) {
  const { t } = useAppTranslation();
  const { apps, isLoading, isError, refetch, setStatus, isChanging } = useTenantAppsPanel(tenantId);

  const next = (status: TenantAppStatus): TenantAppStatus => (status === "Active" ? "Suspended" : "Active");

  return (
    <PageSection title={t("tenant.apps.title", "Apps")}>
      {isLoading ? (
        <SkeletonList rows={3} />
      ) : isError ? (
        <ErrorState description={t("tenant.apps.loadError", "Failed to load apps.")} onRetry={() => refetch()} />
      ) : apps.length === 0 ? (
        <EmptyState title={t("tenant.apps.empty", "This tenant has no apps yet.")} />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {apps.map((app) => (
            <li key={app.id} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <Link href={`/tenant-apps/${app.id}`} className="font-medium underline-offset-4 hover:underline">
                {app.appName}
              </Link>
              <span className="text-muted-foreground">{app.appCode}</span>
              <StatusBadge label={t(`tenantApp.status.${app.status}`, app.status)} tone={TONES[app.status]} />
              {app.status !== "Revoked" ? (
                <Button variant="ghost" size="sm" disabled={isChanging} onClick={() => setStatus(app.id, next(app.status))}>
                  {app.status === "Active"
                    ? t("tenant.apps.suspend", "Suspend")
                    : t("tenant.apps.activate", "Activate")}
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </PageSection>
  );
}
