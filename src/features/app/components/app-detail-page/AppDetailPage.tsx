"use client";

import {
  AdminBreadcrumb,
  ErrorState,
  LoadingState,
  PageContainer,
  PageHeader,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useAppDetailPage } from "./useAppDetailPage";
import { AppOverviewPanel } from "./components/app-overview-panel";
import { ConfigTabs } from "@/features/tenant-app";

export interface AppDetailPageProps {
  appId: string;
}

export function AppDetailPage({ appId }: AppDetailPageProps) {
  const { t } = useAppTranslation();
  const { app, isLoading, isError } = useAppDetailPage(appId);

  if (isLoading) return <LoadingState />;
  if (isError || !app) return <ErrorState title={t("app.detail.notFound", "Application not found.")} />;

  return (
    <PageContainer>
      <PageHeader
        title={app.name}
        description={app.code}
        breadcrumb={
          <AdminBreadcrumb items={[{ label: t("app.list.title", "Applications"), href: "/apps" }, { label: app.name }]} />
        }
        actions={
          <div className="flex items-center gap-2">
            {app.isActive ? (
              <StatusBadge label={t("app.status.active", "Active")} tone="success" />
            ) : (
              <StatusBadge label={t("app.status.inactive", "Inactive")} tone="neutral" />
            )}
            {app.isSystem ? <StatusBadge label={t("app.kind.system", "System")} tone="info" /> : null}
          </div>
        }
      />
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("app.detail.tabOverview", "Overview")}</TabsTrigger>
          <TabsTrigger value="config">{t("app.detail.tabConfig", "Configuration")}</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <AppOverviewPanel app={app} />
        </TabsContent>
        <TabsContent value="config">
          <ConfigTabs owner="apps" id={app.id} />
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
