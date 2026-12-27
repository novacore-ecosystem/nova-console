"use client";

import Link from "next/link";
import { Button, EmptyState, PageSection, SkeletonList, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";
import { Plus } from "lucide-react";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { LinkAppDialog } from "./components";
import { useTenantAppsPanel } from "./useTenantAppsPanel";
import type { TenantAppStatus } from "@/services/tenant-app";

const TONES = { Active: "success", Suspended: "warning", Revoked: "neutral" } as const;

export function TenantAppsPanel({ tenantId }: { tenantId: string }) {
  const { t } = useAppTranslation();
  const { apps, canLink, canChangeStatus, isLinkOpen, onOpenLink, onLinkOpenChange, isLoading, isError, refetch, setStatus, isChanging } = useTenantAppsPanel(tenantId);

  const next = (status: TenantAppStatus): TenantAppStatus => (status === "Active" ? "Suspended" : "Active");

  return (
    <PageSection
      title={t("tenant.apps.title", "Apps")}
      actions={
        canLink ? (
          <Button size="sm" onClick={onOpenLink}>
            <Plus />
            {t("tenant.apps.link", "Link app")}
          </Button>
        ) : undefined
      }
    >
      {isLoading ? (
        <SkeletonList rows={3} />
      ) : isError ? (
        <LoadUnavailable onRetry={() => refetch()} />
      ) : apps.length === 0 ? (
        <EmptyState title={t("tenant.apps.empty", "This tenant has no apps yet.")} />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {apps.map((app) => (
            <li key={app.id} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <span className="min-w-0 flex-1">
                <Link href={`/tenant-apps/${app.id}`} className="font-medium underline-offset-4 hover:underline">
                  {app.appName}
                </Link>
                {app.note ? (
                  <span className="block truncate text-xs italic text-muted-foreground" title={app.note}>
                    {app.note}
                  </span>
                ) : null}
              </span>
              <span className="text-muted-foreground">{app.appCode}</span>
              <Link href={`/tenants/${tenantId}/permissions`} className="text-xs underline-offset-4 hover:underline">
                {t("tenant.apps.scope", "Permission scope")}
              </Link>
              <Link href={`/tenants/${tenantId}/roles`} className="text-xs underline-offset-4 hover:underline">
                {t("tenant.apps.roles", "Roles")}
              </Link>
              <StatusBadge label={t(`tenantApp.status.${app.status}`, app.status)} tone={TONES[app.status]} />
              {canChangeStatus && app.status !== "Revoked" ? (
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
      <LinkAppDialog
        tenantId={tenantId}
        linkedAppCodes={apps.map((app) => app.appCode)}
        open={isLinkOpen}
        onOpenChange={onLinkOpenChange}
      />
    </PageSection>
  );
}
