"use client";

import {
  AdminBreadcrumb,
  Button,
  ContentPanel,
  ErrorState,
  LoadingState,
  PageContainer,
  PageHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantDetailPage } from "./useTenantDetailPage";
import { TenantOverviewPanel } from "./components/tenant-overview-panel";
import { TenantAppsPanel } from "./components/tenant-apps-panel";
import { TenantStoragePanel } from "./components/tenant-storage-panel";
import { TenantConnectionsPanel } from "./components/tenant-connections-panel";
import { TenantStatusBadge } from "@/features/tenant/components/tenant-status-badge";
import { TenantIdentityForm } from "@/features/tenant/shared/components/tenant-identity-form";

export interface TenantDetailPageProps {
  tenantId: string;
}

export function TenantDetailPage({ tenantId }: TenantDetailPageProps) {
  const { t } = useAppTranslation();
  const { tenant, isLoading, isError, action, startEditing, stopEditing } = useTenantDetailPage(tenantId);

  if (isLoading) return <LoadingState />;
  if (isError || !tenant) return <ErrorState title={t("tenant.detail.notFound", "Tenant not found.")} />;

  return (
    <PageContainer>
      <PageHeader
        title={tenant.name}
        description={tenant.code}
        breadcrumb={
          <AdminBreadcrumb
            items={[{ label: t("tenant.list.title", "Tenants"), href: "/tenants" }, { label: tenant.name }]}
          />
        }
        actions={
          <div className="flex items-center gap-2">
            <TenantStatusBadge status={tenant.status} />
            {action === "detail" ? (
              <Button variant="outline" size="sm" onClick={startEditing}>
                {t("common.actions.edit", "Edit")}
              </Button>
            ) : null}
          </div>
        }
      />
      {/* Panels mount only while their tab is open, so each switch reads fresh data */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("tenant.detail.tabOverview", "Overview")}</TabsTrigger>
          <TabsTrigger value="apps">{t("tenant.detail.tabApps", "Apps")}</TabsTrigger>
          <TabsTrigger value="storage">{t("tenant.detail.tabStorage", "Storage")}</TabsTrigger>
          <TabsTrigger value="connections">{t("tenant.detail.tabConnections", "Connections")}</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          {action === "update" ? (
            <ContentPanel>
              <TenantIdentityForm mode="update" tenant={tenant} onSuccess={stopEditing} onCancel={stopEditing} />
            </ContentPanel>
          ) : (
            <TenantOverviewPanel tenant={tenant} />
          )}
        </TabsContent>
        <TabsContent value="apps">
          <TenantAppsPanel tenantId={tenant.id} />
        </TabsContent>
        <TabsContent value="storage">
          <TenantStoragePanel tenantId={tenant.id} />
        </TabsContent>
        <TabsContent value="connections">
          <TenantConnectionsPanel tenantId={tenant.id} />
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
