"use client";

import { AdminBreadcrumb, ErrorState, LoadingState, PageContainer, PageHeader } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantAppPage } from "./useTenantAppPage";
import { SectionCard } from "./shared";
import { ConfigTabs } from "@/features/tenant-app/components/config-tabs";
import { TenantAppAdminsPanel, TenantAppClientsPanel, TenantAppNotePanel } from "./components";

export function TenantAppPage({ tenantAppId }: { tenantAppId: string }) {
  const { t } = useAppTranslation();
  const page = useTenantAppPage(tenantAppId);

  if (page.isLoading) return <LoadingState />;
  if (page.isError || !page.tenantApp) return <ErrorState title={t("tenantApp.notFound", "Tenant app not found.")} />;

  const { tenantApp } = page;

  return (
    <PageContainer>
      <PageHeader
        title={tenantApp.appCode}
        description={t("tenantApp.subtitle", "Configuration of this app for the tenant")}
        breadcrumb={
          <AdminBreadcrumb
            items={[
              { label: t("tenant.list.title", "Tenants"), href: "/tenants" },
              { label: t("tenantApp.tenant", "Tenant"), href: `/tenants/${tenantApp.tenantId}` },
              { label: tenantApp.appCode },
            ]}
          />
        }
      />
      <TenantAppNotePanel key={tenantApp.note ?? ""} tenantAppId={tenantApp.id} note={tenantApp.note} />
      <SectionCard title={t("tenantApp.config.title", "Configuration")}>
        <ConfigTabs owner="tenant-apps" id={tenantApp.id} />
      </SectionCard>
      <TenantAppClientsPanel tenantAppId={tenantApp.id} />
      <TenantAppAdminsPanel tenantAppId={tenantApp.id} isAppActive={tenantApp.status === "Active"} />
    </PageContainer>
  );
}
