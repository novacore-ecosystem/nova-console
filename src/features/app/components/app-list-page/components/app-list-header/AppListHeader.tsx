"use client";

import { AdminBreadcrumb, Button, PageHeader } from "@novacore-ecosystem/frontend-next-shadcn";
import { Plus } from "lucide-react";

import { useAppTranslation } from "@/shared/i18n";
import { AppCreateDialog } from "../app-create-dialog";
import { useAppListHeader } from "./useAppListHeader";

export function AppListHeader() {
  const { t } = useAppTranslation();
  const { canCreate, isCreateOpen, onOpenCreate, onCreateOpenChange } = useAppListHeader();

  return (
    <>
      <PageHeader
        title={t("app.list.title", "Applications")}
        description={t("app.list.description", "Manage the client applications accounts can log into.")}
        breadcrumb={<AdminBreadcrumb items={[{ label: t("app.list.title", "Applications") }]} />}
        actions={
          canCreate ? (
            <Button onClick={onOpenCreate}>
              <Plus />
              {t("app.list.newApp", "New application")}
            </Button>
          ) : undefined
        }
      />
      <AppCreateDialog open={isCreateOpen} onOpenChange={onCreateOpenChange} />
    </>
  );
}
