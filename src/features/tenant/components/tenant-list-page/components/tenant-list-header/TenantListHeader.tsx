"use client";

import { AdminBreadcrumb, Button, PageHeader } from "@novacore-ecosystem/frontend-next-shadcn";
import { Plus } from "lucide-react";

import { useAppTranslation } from "@/shared/i18n";
import { TenantCreateDialog } from "../tenant-create-dialog";
import { useTenantListHeader } from "./useTenantListHeader";

export function TenantListHeader() {
  const { t } = useAppTranslation();
  const { canCreate, isCreateOpen, onOpenCreate, onCreateOpenChange } = useTenantListHeader();

  return (
    <>
      <PageHeader
        title={t("tenant.list.title", "Tenants")}
        description={t("tenant.list.description", "Manage NovaCore tenants.")}
        breadcrumb={<AdminBreadcrumb items={[{ label: t("tenant.list.title", "Tenants") }]} />}
        actions={
          canCreate ? (
            <Button onClick={onOpenCreate}>
              <Plus />
              {t("tenant.list.newTenant", "New tenant")}
            </Button>
          ) : undefined
        }
      />
      <TenantCreateDialog open={isCreateOpen} onOpenChange={onCreateOpenChange} />
    </>
  );
}
