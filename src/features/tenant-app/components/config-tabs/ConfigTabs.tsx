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
import { OperationalPanel } from "./components/operational-panel";
import { LanguagePanel } from "./components/language-panel";
import { JsonResourcePanel } from "./shared/components/json-resource-panel";
import { TranslationsPanel } from "./components/translations-panel";

export interface ConfigTabsProps {
  owner: ConfigOwner;
  id: string;
}

/** The three config areas of an app or a tenant app; only the open one is mounted, so it reads fresh */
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
          <TabsTrigger value="registration">{t("tenantApp.tab.registration", "Registration")}</TabsTrigger>
          <TabsTrigger value="language">{t("tenantApp.tab.language", "Language")}</TabsTrigger>
          <TabsTrigger value="content">{t("tenantApp.tab.content", "Appearance and content")}</TabsTrigger>
          <TabsTrigger value="translations">{t("tenantApp.tab.translations", "Translations")}</TabsTrigger>
        </TabsList>
        <TabsContent value="registration">
          <OperationalPanel owner={owner} tenantAppId={id} onDirtyChange={guard.dirtyOf("registration")} />
        </TabsContent>
        <TabsContent value="language">
          <LanguagePanel owner={owner} tenantAppId={id} onDirtyChange={guard.dirtyOf("language")} />
        </TabsContent>
        <TabsContent value="content">
          <JsonResourcePanel
            owner={owner}
            tenantAppId={id}
            language="base"
            part="configuration"
            onDirtyChange={guard.dirtyOf("resource")}
          />
        </TabsContent>
        <TabsContent value="translations">
          <TranslationsPanel
            owner={owner}
            tenantAppId={id}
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
    </>
  );
}
