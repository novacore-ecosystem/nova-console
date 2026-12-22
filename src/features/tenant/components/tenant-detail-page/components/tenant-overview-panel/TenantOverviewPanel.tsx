"use client";

import { ContentPanel, PageSection, RelativeTime } from "@novacore-ecosystem/frontend-next-shadcn";

import { PanelEditButton } from "@/shared/components";
import { useAppTranslation, useLocale } from "@/shared/i18n";
import { TenantIdentityForm } from "@/features/tenant/shared/components/tenant-identity-form";
import { useTenantOverviewPanel } from "./useTenantOverviewPanel";
import { TenantStatusActions } from "@/features/tenant/shared/components/tenant-status-actions";
import { TenantStatusBadge } from "@/features/tenant/components/tenant-status-badge";
import type { TenantDetailDto } from "@/services/tenant";

export interface TenantOverviewPanelProps {
  tenant: TenantDetailDto;
}

export function TenantOverviewPanel({ tenant }: TenantOverviewPanelProps) {
  const { t } = useAppTranslation();
  const { locale } = useLocale();
  const none = t("tenant.overview.none", "Not set");
  const { canEdit, isEditing, onToggleEdit, onStopEdit } = useTenantOverviewPanel();

  return (
    <PageSection
      title={t("tenant.overview.title", "Identity")}
      actions={
        <div className="flex items-center gap-2">
          <TenantStatusActions tenantId={tenant.id} name={tenant.name} status={tenant.status} />
          {canEdit ? <PanelEditButton isEditing={isEditing} onToggle={onToggleEdit} /> : null}
        </div>
      }
    >
      <ContentPanel>
        {isEditing ? (
          <TenantIdentityForm
            mode="update"
            tenant={tenant}
            onSuccess={onStopEdit}
            onCancel={onStopEdit}
          />
        ) : (
        <dl className="grid grid-cols-2 gap-x-8 gap-y-5 text-sm md:grid-cols-3">
          <div>
            <dt className="text-muted-foreground">{t("tenant.form.code", "Code")}</dt>
            <dd className="font-mono">{tenant.code}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("tenant.form.name", "Name")}</dt>
            <dd>{tenant.name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("tenant.table.status", "Status")}</dt>
            <dd>
              <TenantStatusBadge status={tenant.status} />
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("tenant.overview.version", "Bootstrap version")}</dt>
            <dd>{tenant.version}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("tenant.overview.createdAt", "Created")}</dt>
            <dd>
              <RelativeTime date={tenant.createdAt} mode="absolute" locale={locale} />
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("tenant.overview.updatedAt", "Updated")}</dt>
            <dd>
              <RelativeTime date={tenant.updatedAt} mode="absolute" locale={locale} />
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("tenant.form.logoUrl", "Logo")}</dt>
            <dd className="flex items-center gap-2">
              {tenant.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={tenant.logoUrl} alt="" className="h-6 w-6 rounded object-contain" />
              ) : null}
              <span className="truncate text-muted-foreground">{tenant.logoUrl ?? none}</span>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("tenant.form.faviconUrl", "Favicon")}</dt>
            <dd className="flex items-center gap-2">
              {tenant.faviconUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={tenant.faviconUrl} alt="" className="h-4 w-4 rounded object-contain" />
              ) : null}
              <span className="truncate text-muted-foreground">{tenant.faviconUrl ?? none}</span>
            </dd>
          </div>
        </dl>
        )}
      </ContentPanel>
    </PageSection>
  );
}
