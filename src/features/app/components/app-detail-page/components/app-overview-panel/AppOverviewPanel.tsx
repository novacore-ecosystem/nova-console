"use client";

import { ContentPanel, PageSection, RelativeTime, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { PanelEditButton } from "@/shared/components";
import { useAppTranslation, useLocale } from "@/shared/i18n";
import { AppIdentityForm } from "@/features/app/shared/components/app-identity-form";
import { useAppOverviewPanel } from "./useAppOverviewPanel";
import type { AppDetailDto } from "@/services/app";

export interface AppOverviewPanelProps {
  app: AppDetailDto;
}

export function AppOverviewPanel({ app }: AppOverviewPanelProps) {
  const { t } = useAppTranslation();
  const { locale } = useLocale();
  const { canEdit, isEditing, onToggleEdit, onStopEdit } = useAppOverviewPanel();

  return (
    <PageSection
      title={t("app.overview.title", "Identity")}
      actions={canEdit ? <PanelEditButton isEditing={isEditing} onToggle={onToggleEdit} /> : undefined}
    >
      <ContentPanel>
        {isEditing ? (
          <AppIdentityForm mode="update" app={app} onSuccess={onStopEdit} onCancel={onStopEdit} />
        ) : (
        <dl className="grid grid-cols-2 gap-x-8 gap-y-5 text-sm md:grid-cols-3">
          <div>
            <dt className="text-muted-foreground">{t("app.form.code", "Code")}</dt>
            <dd className="font-mono">{app.code}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("app.form.name", "Name")}</dt>
            <dd>{app.name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("app.table.status", "Status")}</dt>
            <dd>
              {app.isActive ? (
                <StatusBadge label={t("app.status.active", "Active")} tone="success" />
              ) : (
                <StatusBadge label={t("app.status.inactive", "Inactive")} tone="neutral" />
              )}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("app.form.description", "Description")}</dt>
            <dd className="text-muted-foreground">{app.description ?? t("app.overview.none", "Not set")}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("app.overview.revision", "Revision")}</dt>
            <dd>{app.revision}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("app.table.kind", "Type")}</dt>
            <dd>
              {app.isSystem ? (
                <StatusBadge label={t("app.kind.system", "System")} tone="info" />
              ) : (
                t("app.kind.custom", "Custom")
              )}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("app.table.createdAt", "Created")}</dt>
            <dd>
              <RelativeTime date={app.createdAt} mode="absolute" locale={locale} />
            </dd>
          </div>
        </dl>
        )}
      </ContentPanel>
    </PageSection>
  );
}
