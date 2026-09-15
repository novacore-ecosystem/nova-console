"use client";

import { Button, ConfirmDialog, ContentPanel, PageSection, RelativeTime, StatusBadge } from "@novacore/frontend-next-shadcn";

import { useAppTranslation, useLocale } from "@/shared/i18n";
import { useAppOverviewPanel } from "@/features/app/components/AppDetailPage/AppOverviewPanel/useAppOverviewPanel";
import type { AppDetailDto } from "@/services/app";

export interface AppOverviewPanelProps {
  app: AppDetailDto;
}

export function AppOverviewPanel({ app }: AppOverviewPanelProps) {
  const { t } = useAppTranslation();
  const { locale } = useLocale();
  const { isDeleteConfirmOpen, openDeleteConfirm, setDeleteConfirmOpen, confirmDelete, isDeleting, deleteError } =
    useAppOverviewPanel(app);

  return (
    <PageSection
      title={t("app.overview.title", "Identity")}
      actions={
        <Button variant="outline" size="sm" className="text-destructive" onClick={openDeleteConfirm}>
          {t("common.actions.delete", "Delete")}
        </Button>
      }
    >
      <ContentPanel>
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
            <dt className="text-muted-foreground">{t("app.overview.createdAt", "Created")}</dt>
            <dd>
              <RelativeTime date={app.createdAt} mode="absolute" locale={locale} />
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("app.overview.updatedAt", "Updated")}</dt>
            <dd>
              <RelativeTime date={app.updatedAt} mode="absolute" locale={locale} />
            </dd>
          </div>
        </dl>
      </ContentPanel>

      <ConfirmDialog
        open={isDeleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        title={t("app.delete.title", "Delete application?")}
        description={t(
          "app.delete.description",
          `"${app.name}" will be permanently removed. Any account still assigned to it will no longer be able to log in through it.`,
          { name: app.name },
        )}
        confirmLabel={t("common.actions.delete", "Delete")}
        confirmVariant="destructive"
        loading={isDeleting}
        error={deleteError}
        onConfirm={confirmDelete}
      />
    </PageSection>
  );
}
