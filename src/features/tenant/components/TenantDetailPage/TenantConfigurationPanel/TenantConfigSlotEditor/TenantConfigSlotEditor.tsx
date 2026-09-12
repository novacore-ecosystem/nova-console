"use client";

import { Button, Tabs, TabsList, TabsTrigger, Textarea } from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useTenantConfigSlotEditor } from "@/features/tenant/components/TenantDetailPage/TenantConfigurationPanel/TenantConfigSlotEditor/useTenantConfigSlotEditor";
import { TenantConfigFieldsEditor } from "@/features/tenant/components/TenantDetailPage/TenantConfigurationPanel/TenantConfigSlotEditor/TenantConfigFieldsEditor";
import type { TenantConfigSlot } from "@/features/tenant/components/TenantDetailPage/TenantConfigurationPanel/useTenantConfigurationPanel";

export interface TenantConfigSlotEditorProps {
  slot: TenantConfigSlot;
}

/**
 * One language slot's editor. Fields and JSON are two renderings of the exact same
 * `slot.text`/`slot.onChangeText` state — switching modes never duplicates or loses
 * in-progress edits, and there is exactly one Save action either way.
 */
export function TenantConfigSlotEditor({ slot }: TenantConfigSlotEditorProps) {
  const { t } = useAppTranslation();
  const { mode, setMode } = useTenantConfigSlotEditor();

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <div className="flex items-center justify-between gap-2">
        <Tabs value={mode} onValueChange={(value) => setMode(value as "fields" | "json")}>
          <TabsList>
            <TabsTrigger value="fields">{t("tenant.config.modeFields", "Fields")}</TabsTrigger>
            <TabsTrigger value="json">{t("tenant.config.modeJson", "JSON")}</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button size="sm" onClick={slot.onSave} loading={slot.isSaving}>
          {t("common.actions.save", "Save")}
        </Button>
      </div>

      {mode === "fields" ? (
        <TenantConfigFieldsEditor
          text={slot.text}
          onChangeText={slot.onChangeText}
          onSwitchToJson={() => setMode("json")}
        />
      ) : (
        <Textarea
          value={slot.text}
          onChange={(event) => slot.onChangeText(event.target.value)}
          rows={16}
          className="font-mono text-xs"
          spellCheck={false}
        />
      )}

      {slot.parseError ? (
        <p role="alert" className="text-sm text-destructive">
          {slot.parseError}
        </p>
      ) : null}
      {slot.saveError ? (
        <p role="alert" className="text-sm text-destructive">
          {slot.saveError}
        </p>
      ) : null}
    </div>
  );
}
