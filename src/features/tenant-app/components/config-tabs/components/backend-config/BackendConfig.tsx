"use client";

import type { ConfigOwner } from "@/services/tenant-app";
import { HowTo } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { LanguagePanel } from "../language-panel";
import { OperationalPanel } from "../operational-panel";
import {
  BACKEND_SECTIONS,
  CURRENCY_OPTIONS,
  DATE_FORMAT_OPTIONS,
  TIMEZONE_OPTIONS,
  type BackendSection,
} from "./backend-config.constants";
import { MockSettingPanel } from "./components/mock-setting-panel";
import { useBackendConfig } from "./useBackendConfig";

export interface BackendConfigProps {
  owner: ConfigOwner;
  tenantAppId: string;
  guard: (action: () => void) => void;
  dirtyOf: (key: string) => (dirty: boolean) => void;
}

/** Settings the backend services read: a sidebar of groups with the open group beside it */
export function BackendConfig({ owner, tenantAppId, guard, dirtyOf }: BackendConfigProps) {
  const { t } = useAppTranslation();
  const page = useBackendConfig(guard);
  const onDirty = dirtyOf("backend");

  const labels: Record<BackendSection, string> = {
    registration: t("tenantApp.tab.registration", "Registration"),
    language: t("tenantApp.tab.language", "Default language"),
    timezone: t("tenantApp.timezone.title", "Time zone"),
    dateFormat: t("tenantApp.dateFormat.title", "Date and time format"),
    currency: t("tenantApp.currency.title", "Currency"),
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <nav className="grid content-start gap-1 rounded-lg border border-border p-2" aria-label={t("tenantApp.backend.nav", "Backend settings")}>
        {BACKEND_SECTIONS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => page.onSelect(item.key)}
            className={`flex items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-accent/40 ${page.section === item.key ? "bg-accent font-medium" : ""}`}
          >
            <span>{labels[item.key]}</span>
            {item.isMock ? <span className="text-[10px] uppercase text-muted-foreground">{t("tenantApp.mock.preview", "Preview")}</span> : null}
          </button>
        ))}
      </nav>

      <div className="grid content-start gap-4">
        {page.section === "registration" ? (
          <>
            <OperationalPanel owner={owner} tenantAppId={tenantAppId} onDirtyChange={onDirty} />
            <HowTo
              title={t("tenantApp.registration.howTo", "How to")}
              steps={[
                t("tenantApp.registration.step1", "Turn a switch on to require it when a person signs up."),
                t("tenantApp.registration.step2", "Press Save. The change applies to new sign-ups only."),
                t("tenantApp.registration.step3", "Reset to inherit removes the choice made here, so the level above decides again."),
              ]}
            />
          </>
        ) : null}
        {page.section === "language" ? (
          <>
            <LanguagePanel owner={owner} tenantAppId={tenantAppId} onDirtyChange={onDirty} />
            <HowTo
              title={t("tenantApp.language.howTo", "How to")}
              steps={[
                t("tenantApp.language.step1", "Pick the language to use when a client names none or one that is not offered."),
                t("tenantApp.language.step2", "Press Save. Add the texts of that language under Frontend > Translations."),
              ]}
            />
          </>
        ) : null}
        {page.section === "timezone" ? (
          <MockSettingPanel
            title={labels.timezone}
            affects={t("tenantApp.timezone.affects", "Affects: times shown in lists, reports and messages.")}
            fieldLabel={t("tenantApp.timezone.field", "Time zone")}
            options={TIMEZONE_OPTIONS}
            initial="Asia/Ho_Chi_Minh"
            onDirtyChange={onDirty}
          />
        ) : null}
        {page.section === "dateFormat" ? (
          <MockSettingPanel
            title={labels.dateFormat}
            affects={t("tenantApp.dateFormat.affects", "Affects: how dates and times are written on screen.")}
            fieldLabel={t("tenantApp.dateFormat.field", "Format")}
            options={DATE_FORMAT_OPTIONS}
            initial="dd/MM/yyyy HH:mm"
            onDirtyChange={onDirty}
          />
        ) : null}
        {page.section === "currency" ? (
          <MockSettingPanel
            title={labels.currency}
            affects={t("tenantApp.currency.affects", "Affects: prices and amounts shown to users.")}
            fieldLabel={t("tenantApp.currency.field", "Currency")}
            options={CURRENCY_OPTIONS}
            initial="VND"
            onDirtyChange={onDirty}
          />
        ) : null}
      </div>
    </div>
  );
}
