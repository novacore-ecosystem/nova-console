"use client";

import { Button } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useAppActions } from "@/features/app/components/AppListPage/AppActions/useAppActions";
import type { AppSummaryDto } from "@/services/app";

export interface AppActionsProps {
  app: AppSummaryDto;
}

export function AppActions({ app }: AppActionsProps) {
  const { t } = useAppTranslation();
  const { toggleActive, isToggling } = useAppActions(app);

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" loading={isToggling} onClick={toggleActive}>
        {app.isActive ? t("app.actions.deactivate", "Deactivate") : t("app.actions.activate", "Activate")}
      </Button>
    </div>
  );
}
