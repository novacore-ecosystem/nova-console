"use client";

import Link from "next/link";
import {
  AdminBreadcrumb,
  Button,
  FormField,
  FormSection,
  PageContainer,
  PageHeader,
  Select,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import type { ThemeChoice } from "@/shared/theme";
import { MailSettings } from "./components/mail-settings";
import { useSettingsPage } from "./useSettingsPage";

export function SettingsPage() {
  const { t } = useAppTranslation();
  const { theme, setTheme } = useSettingsPage();

  const modeOptions: { value: ThemeChoice; label: string }[] = [
    { value: "light", label: t("settings.appearance.modeLight", "Light") },
    { value: "dark", label: t("settings.appearance.modeDark", "Dark") },
  ];

  return (
    <PageContainer>
      <PageHeader
        title={t("settings.title", "Settings")}
        description={t("settings.description", "Manage how NovaCore Console looks and behaves for you.")}
        breadcrumb={<AdminBreadcrumb items={[{ label: t("settings.title", "Settings") }]} />}
      />
      <Tabs defaultValue="appearance">
        <TabsList>
          <TabsTrigger value="appearance">{t("settings.tabAppearance", "Appearance")}</TabsTrigger>
          <TabsTrigger value="language">{t("settings.tabLanguage", "Language")}</TabsTrigger>
          <TabsTrigger value="email">{t("settings.tabEmail", "Email")}</TabsTrigger>
        </TabsList>

        <TabsContent value="appearance">
          <FormSection
            title={t("settings.appearance.title", "Theme")}
            description={t(
              "settings.appearance.description",
              "Choose how the content area looks. Navigation stays on the NovaCore brand theme regardless of this setting.",
            )}
          >
            <FormField label={t("settings.appearance.modeLabel", "Mode")} htmlFor="settings-appearance-mode">
              <Select
                value={theme}
                onValueChange={(value) => setTheme(value as ThemeChoice)}
                options={modeOptions}
              />
            </FormField>
          </FormSection>
        </TabsContent>

        <TabsContent value="language">
          <FormSection
            title={t("settings.language.title", "Console language")}
            description={t(
              "settings.language.description",
              "Browse and override translation values used across the console.",
            )}
          >
            <Button variant="outline" asChild>
              <Link href="/localization">{t("settings.language.goTo", "Open Console Language")}</Link>
            </Button>
          </FormSection>
        </TabsContent>

        <TabsContent value="email">
          <MailSettings />
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
