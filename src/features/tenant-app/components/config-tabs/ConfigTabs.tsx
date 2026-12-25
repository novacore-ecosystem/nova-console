"use client";

import {
  ConfirmDialog,
  ErrorState,
  LoadingState,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import type { ConfigOwner } from "@/services/tenant-app";
import { useConfigTabs } from "./useConfigTabs";
import { BackendConfig } from "./components/backend-config";
import { FrontendConfig } from "./components/frontend-config";

export interface ConfigTabsProps {
  owner: ConfigOwner;
  id: string;
}

/** Configuration of an app or a tenant app, split into what the backend reads and what the frontend shows */
export function ConfigTabs({ owner, id }: ConfigTabsProps) {
  const { t } = useAppTranslation();
  const page = useConfigTabs(owner, id);
  const { guard } = page;

  if (page.isLoading) return <LoadingState />;
  if (page.isError) return <ErrorState title={t("tenantApp.loadError", "Failed to load.")} />;

  return (
    <>
      <Tabs value={page.tab} onValueChange={page.changeTab}>
        <TabsList>
          <TabsTrigger value="backend">{t("tenantApp.tab.backend", "Backend")}</TabsTrigger>
          <TabsTrigger value="frontend">{t("tenantApp.tab.frontend", "Frontend")}</TabsTrigger>
        </TabsList>
        <TabsContent value="backend">
          <BackendConfig owner={owner} tenantAppId={id} guard={guard.request} dirtyOf={guard.dirtyOf} />
        </TabsContent>
        <TabsContent value="frontend">
          <FrontendConfig
            owner={owner}
            tenantAppId={id}
            languages={page.languages}
            guard={guard.request}
            dirtyOf={guard.dirtyOf}
            onLanguagesChanged={page.refetchLanguages}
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
    </>
  );
}
