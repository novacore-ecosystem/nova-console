"use client";

import Link from "next/link";
import { EmptyState, ErrorState, PageSection, SkeletonList } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { usePlatformCapacity } from "@/features/dashboard/components/dashboard-page/usePlatformCapacity";
import { TenantStatusBadge } from "@/features/tenant/components/tenant-status-badge";
import { formatBytes } from "@/features/dashboard/components/dashboard-page/formatBytes";

const MAX_ROWS = 10;

/** Tenants by storage used, with the apps each one runs */
export function TenantUsagePanel() {
  const { t } = useAppTranslation();
  const capacity = usePlatformCapacity();

  const storageByTenant = new Map(capacity.storage?.tenants.map((x) => [x.tenantId, x]));
  const defaultQuota = capacity.storage?.defaultQuotaBytes ?? 0;

  const rows = (capacity.tenants?.tenants ?? [])
    .map((tenant) => {
      const storage = storageByTenant.get(tenant.tenantId);
      return { tenant, used: storage?.usedBytes ?? 0, quota: storage?.quotaBytes ?? defaultQuota };
    })
    .sort((a, b) => b.used - a.used)
    .slice(0, MAX_ROWS);

  return (
    <PageSection title={t("dashboard.usage.title", "Tenant usage")}>
      {capacity.isLoading ? (
        <SkeletonList rows={4} />
      ) : capacity.isError ? (
        <ErrorState description={t("dashboard.usage.loadError", "Failed to load usage.")} onRetry={capacity.refetch} />
      ) : rows.length === 0 ? (
        <EmptyState title={t("dashboard.usage.empty", "No tenants yet.")} />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {rows.map(({ tenant, used, quota }) => (
            <li key={tenant.tenantId} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 px-3 py-2 text-sm">
              <Link href={`/tenants/${tenant.tenantId}`} className="font-medium underline-offset-4 hover:underline">
                {tenant.name}
              </Link>
              <span className="text-muted-foreground">
                {t("dashboard.usage.apps", "{{count}} apps", { count: tenant.activeApps })}
              </span>
              <span className="tabular-nums">
                {formatBytes(used)} / {formatBytes(quota)}
              </span>
              <TenantStatusBadge status={tenant.status} />
            </li>
          ))}
        </ul>
      )}
    </PageSection>
  );
}
