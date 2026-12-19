"use client";

import {
  AdminBreadcrumb,
  ConfirmDialog,
  ErrorState,
  LoadingState,
  PageContainer,
  PageHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantAppPage } from "@/features/tenant-app/components/TenantAppPage/useTenantAppPage";
import { OperationalPanel } from "@/features/tenant-app/components/TenantAppPage/OperationalPanel";
import { LanguagePanel } from "@/features/tenant-app/components/TenantAppPage/LanguagePanel";
import { JsonResourcePanel } from "@/features/tenant-app/components/TenantAppPage/JsonResourcePanel";
import { TranslationsPanel } from "@/features/tenant-app/components/TenantAppPage/TranslationsPanel";

export function TenantAppPage({ tenantAppId }: { tenantAppId: string }) {
  const { t } = useAppTranslation();
  const page = useTenantAppPage(tenantAppId);
  const { guard } = page;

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
      {/* Only the open tab is mounted, so each switch reads fresh data and keeps no state */}
      <Tabs value={page.tab} onValueChange={page.changeTab}>
        <TabsList>
          <TabsTrigger value="operational">{t("tenantApp.tab.operational", "Operation")}</TabsTrigger>
          <TabsTrigger value="content">{t("tenantApp.tab.content", "Appearance and content")}</TabsTrigger>
          <TabsTrigger value="translations">{t("tenantApp.tab.translations", "Translations")}</TabsTrigger>
        </TabsList>
        <TabsContent value="operational">
          <OperationalPanel tenantAppId={tenantApp.id} onDirtyChange={guard.dirtyOf("registration")} />
          <LanguagePanel tenantAppId={tenantApp.id} onDirtyChange={guard.dirtyOf("language")} />
        </TabsContent>
        <TabsContent value="content">
          <JsonResourcePanel
            tenantAppId={tenantApp.id}
            language="base"
            part="configuration"
            onDirtyChange={guard.dirtyOf("resource")}
          />
        </TabsContent>
        <TabsContent value="translations">
          <TranslationsPanel
            tenantAppId={tenantApp.id}
            languages={page.languages}
            guard={guard.request}
            onDirtyChange={guard.dirtyOf("resource")}
          />
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={guard.isConfirming}
        onOpenChange={(open) => {
          if (!open) guard.cancel();
        }}
        title={t("tenantApp.discard.title", "Discard unsaved changes?")}
        description={t("tenantApp.discard.description", "You have edits that are not saved. Leaving drops all of them.")}
        confirmLabel={t("tenantApp.discard.confirm", "Discard")}
        confirmVariant="destructive"
        onConfirm={guard.confirm}
      />
    </PageContainer>
  );
}
