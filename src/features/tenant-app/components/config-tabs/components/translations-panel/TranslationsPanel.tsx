"use client";

import { Button, ConfirmDialog, PageSection, Select } from "@novacore-ecosystem/frontend-next-shadcn";
import { Pencil, Trash2 } from "lucide-react";

import type { ConfigOwner } from "@/services/tenant-app";
import { HowTo } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { JsonResourcePanel } from "@/features/tenant-app/components/config-tabs/shared/components/json-resource-panel";
import { useTranslationsPanel } from "./useTranslationsPanel";

export interface TranslationsPanelProps {
  owner: ConfigOwner;
  tenantAppId: string;
  languages: string[];
  guard: (action: () => void) => void;
  onDirtyChange: (dirty: boolean) => void;
  onChanged: () => void;
}

const EXAMPLE = `{
  "login.title": "Welcome back",
  "login.submit": "Sign in"
}`;

export function TranslationsPanel({
  owner,
  tenantAppId,
  languages,
  guard,
  onDirtyChange,
  onChanged,
}: TranslationsPanelProps) {
  const { t } = useAppTranslation();
  const p = useTranslationsPanel(owner, tenantAppId, languages, guard, onChanged);

  return (
    <PageSection title={t("tenantApp.translations.title", "Translations")}>
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-56">
            <Select
              options={p.options}
              value={p.pick || undefined}
              placeholder={t("tenantApp.translations.pickToAdd", "Choose a language to add")}
              onValueChange={p.onPick}
            />
          </div>
          <Button type="button" variant="outline" disabled={!p.pick} onClick={p.onAdd}>
            {t("tenantApp.translations.add", "Add language")}
          </Button>
        </div>

        {p.languages.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("tenantApp.translations.none", "No language yet. Add one to start translating.")}
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-lg border border-border">
            {p.languages.map((language) => (
              <li
                key={language.code}
                className={`flex items-center gap-3 px-3 py-2 text-sm ${p.editing === language.code ? "bg-accent/40" : ""}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="font-medium">{language.label}</span>
                  <span className="ml-2 text-xs text-muted-foreground">
                    {language.code}
                    {language.isStored ? "" : ` · ${t("tenantApp.translations.unsaved", "not saved yet")}`}
                  </span>
                </span>
                <Button type="button" variant="ghost" size="sm" onClick={() => p.onEdit(language.code)}>
                  <Pencil />
                  {t("common.actions.edit", "Edit")}
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => p.onAskDelete(language.code)}>
                  <Trash2 />
                  {t("common.actions.delete", "Delete")}
                </Button>
              </li>
            ))}
          </ul>
        )}

        {p.error ? (
          <p role="alert" className="text-sm text-destructive">
            {p.error}
          </p>
        ) : null}

        {p.editing ? (
          <JsonResourcePanel
            key={p.editing}
            owner={owner}
            tenantAppId={tenantAppId}
            language={p.editing}
            part="dictionary"
            onDirtyChange={onDirtyChange}
          />
        ) : null}

        <HowTo
          title={t("tenantApp.translations.howTo", "How to")}
          steps={[
            t("tenantApp.translations.step1", "Pick a language and press Add language."),
            t("tenantApp.translations.step2", "Write the texts as a JSON object: the key is the text id the app uses, the value is the translation."),
            t("tenantApp.translations.step3", "Press Save. Press Edit on a row to change it later, Delete to remove that language."),
          ]}
          example={EXAMPLE}
        />
      </div>

      <ConfirmDialog
        open={p.toDelete !== null}
        onOpenChange={(open) => {
          if (!open) p.onCancelDelete();
        }}
        title={t("tenantApp.translations.deleteTitle", "Delete this language?")}
        description={t("tenantApp.translations.deleteDescription", "All texts of this language are removed. This cannot be undone.")}
        confirmLabel={t("common.actions.delete", "Delete")}
        confirmVariant="destructive"
        onConfirm={p.onConfirmDelete}
      />
    </PageSection>
  );
}
