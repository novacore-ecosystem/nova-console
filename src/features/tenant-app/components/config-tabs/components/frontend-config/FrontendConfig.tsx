"use client";

import { PageSection, Tabs, TabsContent, TabsList, TabsTrigger } from "@novacore-ecosystem/frontend-next-shadcn";

import type { ConfigOwner } from "@/services/tenant-app";
import { HowTo } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { JsonResourcePanel } from "../../shared/components/json-resource-panel";
import { TranslationsPanel } from "../translations-panel";
import { useFrontendConfig } from "./useFrontendConfig";

export interface FrontendConfigProps {
  owner: ConfigOwner;
  tenantAppId: string;
  languages: string[];
  guard: (action: () => void) => void;
  dirtyOf: (key: string) => (dirty: boolean) => void;
  onLanguagesChanged: () => void;
}

const CONTENT_EXAMPLE = `{
  "branding": {
    "name": "Acme Support",
    "logoUrl": "https://example.com/logo.png",
    "primaryColor": "#2563eb"
  },
  "texts": {
    "welcome": "How can we help?"
  }
}`;

/** What the app shows to people: its look and content, and its translations */
export function FrontendConfig({
  owner,
  tenantAppId,
  languages,
  guard,
  dirtyOf,
  onLanguagesChanged,
}: FrontendConfigProps) {
  const { t } = useAppTranslation();
  const page = useFrontendConfig(guard);

  return (
    <Tabs value={page.section} onValueChange={page.onSelect}>
      <TabsList>
        <TabsTrigger value="content">{t("tenantApp.tab.content", "Appearance and content")}</TabsTrigger>
        <TabsTrigger value="translations">{t("tenantApp.tab.translations", "Translations")}</TabsTrigger>
      </TabsList>
      <TabsContent value="content">
        <PageSection title={t("tenantApp.content.title", "Appearance and content")}>
          <div className="grid gap-4">
            <JsonResourcePanel
              owner={owner}
              tenantAppId={tenantAppId}
              language="base"
              part="configuration"
              onDirtyChange={dirtyOf("resource")}
            />
            <HowTo
              title={t("tenantApp.content.howTo", "How to")}
              steps={[
                t("tenantApp.content.step1", "This is one JSON object shared by every language: name, logo, colors and fixed content of the app."),
                t("tenantApp.content.step2", "Edit only the keys you need. Keys you remove stay as they were until you set them to null."),
                t("tenantApp.content.step3", "Press Save. Texts that change per language belong under Translations."),
              ]}
              example={CONTENT_EXAMPLE}
            />
          </div>
        </PageSection>
      </TabsContent>
      <TabsContent value="translations">
        <TranslationsPanel
          owner={owner}
          tenantAppId={tenantAppId}
          languages={languages}
          guard={guard}
          onDirtyChange={dirtyOf("resource")}
          onChanged={onLanguagesChanged}
        />
      </TabsContent>
    </Tabs>
  );
}
