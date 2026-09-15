"use client";

import { Button, ConfirmDialog } from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useAppActions } from "@/features/app/components/AppListPage/AppActions/useAppActions";
import type { AppSummaryDto } from "@/services/app";

export interface AppActionsProps {
  app: AppSummaryDto;
}

export function AppActions({ app }: AppActionsProps) {
  const { t } = useAppTranslation();
  const {
    toggleActive,
    isToggling,
    isDeleteConfirmOpen,
    openDeleteConfirm,
    setDeleteConfirmOpen,
    confirmDelete,
    isDeleting,
    deleteError,
  } = useAppActions(app);

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" loading={isToggling} onClick={toggleActive}>
        {app.isActive ? t("app.actions.deactivate", "Deactivate") : t("app.actions.activate", "Activate")}
      </Button>
      <Button variant="ghost" size="sm" className="text-destructive" onClick={openDeleteConfirm}>
        {t("common.actions.delete", "Delete")}
      </Button>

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
    </div>
  );
}
