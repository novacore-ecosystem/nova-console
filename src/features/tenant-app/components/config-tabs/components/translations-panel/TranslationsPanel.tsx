"use client";

import { useState } from "react";
import { Button, Input, PageSection, Select } from "@novacore-ecosystem/frontend-next-shadcn";

import type { ConfigOwner } from "@/services/tenant-app";
import { useAppTranslation } from "@/shared/i18n";
import { JsonResourcePanel } from "@/features/tenant-app/components/config-tabs/shared/components/json-resource-panel";

export interface TranslationsPanelProps {
  owner: ConfigOwner;
  tenantAppId: string;
  languages: string[];
  guard: (action: () => void) => void;
  onDirtyChange: (dirty: boolean) => void;
}

/** One language at a time: switching asks first when edits exist, and only that language is saved */
export function TranslationsPanel({ owner, tenantAppId, languages, guard, onDirtyChange }: TranslationsPanelProps) {
  const { t } = useAppTranslation();
  const [extra, setExtra] = useState<string[]>([]);
  const [language, setLanguage] = useState<string | null>(languages[0] ?? null);
  const [draft, setDraft] = useState("");

  const options = [...new Set([...languages, ...extra])].map((code) => ({ value: code, label: code }));
  const canAdd = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})?$/.test(draft) && !options.some((o) => o.value === draft);

  return (
    <PageSection title={t("tenantApp.translations.title", "Translations")}>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <div className="w-48">
          <Select
            options={options}
            value={language ?? undefined}
            placeholder={t("tenantApp.translations.pick", "Choose a language")}
            onValueChange={(next) => guard(() => setLanguage(next))}
          />
        </div>
        <Input
          className="w-32"
          placeholder="vi, zh-CN"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <Button
          type="button"
          variant="outline"
          disabled={!canAdd}
          onClick={() =>
            guard(() => {
              setExtra((current) => [...current, draft]);
              setLanguage(draft);
              setDraft("");
            })
          }
        >
          {t("tenantApp.translations.add", "Add language")}
        </Button>
      </div>
      {language ? (
        <JsonResourcePanel
          key={language}
          owner={owner}
          tenantAppId={tenantAppId}
          language={language}
          part="dictionary"
          onDirtyChange={onDirtyChange}
        />
      ) : (
        <p className="text-sm text-muted-foreground">
          {t("tenantApp.translations.none", "No language yet. Add one to start translating.")}
        </p>
      )}
    </PageSection>
  );
}
