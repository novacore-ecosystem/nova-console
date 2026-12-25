"use client";

import { Button, FormActions, FormField, PageSection, Select, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import { SavedNotice } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useMockSettingPanel } from "./useMockSettingPanel";

export interface MockSettingPanelProps {
  title: string;
  affects: string;
  fieldLabel: string;
  options: Array<{ value: string; label: string }>;
  initial: string;
  onDirtyChange: (dirty: boolean) => void;
}

/** Preview of a setting the services do not store yet */
export function MockSettingPanel({
  title,
  affects,
  fieldLabel,
  options,
  initial,
  onDirtyChange,
}: MockSettingPanelProps) {
  const { t } = useAppTranslation();
  const p = useMockSettingPanel(initial, onDirtyChange);

  return (
    <PageSection
      title={title}
      actions={<StatusBadge label={t("tenantApp.mock.preview", "Preview")} tone="warning" />}
    >
      <div className="grid gap-4">
        <p className="text-sm text-muted-foreground">{affects}</p>
        <p className="text-xs text-muted-foreground">
          {t("tenantApp.mock.note", "This setting is not stored by the services yet; changes here stay on this page.")}
        </p>
        <div className="w-72">
          <FormField label={fieldLabel} htmlFor="mockSetting">
            <Select id="mockSetting" options={options} value={p.value} onValueChange={p.onChange} />
          </FormField>
        </div>
        <SavedNotice show={p.isSaved} label={t("common.saved", "Saved")} />
        <FormActions>
          <Button type="button" variant="outline" disabled={!p.isDirty} onClick={p.onDiscard}>
            {t("tenantApp.discardChanges", "Discard changes")}
          </Button>
          <Button type="button" disabled={!p.isDirty} onClick={p.onSave}>
            {t("common.actions.save", "Save")}
          </Button>
        </FormActions>
      </div>
    </PageSection>
  );
}
