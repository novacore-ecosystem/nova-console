"use client";

import { X } from "lucide-react";
import { Button, Checkbox, Input, Label, Select } from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import {
  ADDABLE_CONFIG_VALUE_TYPES,
  useTenantConfigFieldsEditor,
  type TenantConfigValueType,
} from "@/features/tenant/components/TenantDetailPage/TenantConfigurationPanel/TenantConfigSlotEditor/TenantConfigFieldsEditor/useTenantConfigFieldsEditor";

export interface TenantConfigFieldsEditorProps {
  text: string;
  onChangeText: (text: string) => void;
  onSwitchToJson: () => void;
}

const TYPE_FALLBACK_LABEL: Record<Exclude<TenantConfigValueType, "object">, string> = {
  string: "String",
  number: "Number",
  boolean: "Boolean",
  null: "Null",
};

export function TenantConfigFieldsEditor({ text, onChangeText, onSwitchToJson }: TenantConfigFieldsEditorProps) {
  const { t } = useAppTranslation();
  const {
    isValid,
    rows,
    newKeyName,
    setNewKeyName,
    newKeyType,
    setNewKeyType,
    addError,
    addKey,
    updateValue,
    removeKey,
    editNullAsText,
  } = useTenantConfigFieldsEditor({ text, onChangeText });

  if (!isValid) {
    return (
      <div className="flex flex-col gap-2 rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
        <p>
          {t(
            "tenant.config.fields.invalidJson",
            "This configuration isn't valid JSON, so it can't be shown as fields.",
          )}
        </p>
        <Button type="button" variant="outline" size="sm" className="self-start" onClick={onSwitchToJson}>
          {t("tenant.config.fields.editAsJson", "Edit as JSON")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("tenant.config.fields.empty", "No keys yet.")}</p>
      ) : (
        <div className="flex flex-col divide-y divide-border rounded-md border border-border">
          {rows.map((row) => (
            <div key={row.key} className="flex items-center gap-3 px-3 py-2">
              <span className="w-1/3 shrink-0 truncate font-mono text-xs text-muted-foreground" title={row.key}>
                {row.key}
              </span>
              <div className="flex flex-1 items-center gap-2 overflow-hidden">
                {row.type === "string" ? (
                  <Input
                    value={row.value as string}
                    onChange={(event) => updateValue(row.key, event.target.value)}
                    className="font-mono text-xs"
                  />
                ) : null}
                {row.type === "number" ? (
                  <Input
                    type="number"
                    value={row.value as number}
                    onChange={(event) => updateValue(row.key, Number(event.target.value))}
                    className="font-mono text-xs"
                  />
                ) : null}
                {row.type === "boolean" ? (
                  <Checkbox
                    checked={row.value as boolean}
                    onCheckedChange={(checked) => updateValue(row.key, checked === true)}
                  />
                ) : null}
                {row.type === "null" ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs italic text-muted-foreground">
                      {t("tenant.config.fields.nullValue", "null")}
                    </span>
                    <Button type="button" variant="ghost" size="sm" onClick={() => editNullAsText(row.key)}>
                      {t("common.actions.edit", "Edit")}
                    </Button>
                  </div>
                ) : null}
                {row.type === "object" ? (
                  <div className="flex flex-1 items-center gap-2 overflow-hidden">
                    <code className="flex-1 truncate rounded bg-muted px-2 py-1 text-xs">
                      {JSON.stringify(row.value)}
                    </code>
                    <Button type="button" variant="ghost" size="sm" onClick={onSwitchToJson}>
                      {t("tenant.config.fields.editAsJson", "Edit as JSON")}
                    </Button>
                  </div>
                ) : null}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t("tenant.config.fields.removeKey", "Remove key")}
                onClick={() => removeKey(row.key)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-end gap-2 rounded-md border border-dashed border-border p-3">
        <div className="flex flex-col gap-1">
          <Label htmlFor="tenant-config-new-key-name">
            {t("tenant.config.fields.newKeyName", "New key")}
          </Label>
          <Input
            id="tenant-config-new-key-name"
            value={newKeyName}
            onChange={(event) => setNewKeyName(event.target.value)}
            className="font-mono text-xs"
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="tenant-config-new-key-type">{t("tenant.config.fields.newKeyType", "Type")}</Label>
          <Select
            id="tenant-config-new-key-type"
            value={newKeyType}
            onValueChange={(value) => setNewKeyType(value as Exclude<TenantConfigValueType, "object">)}
            options={ADDABLE_CONFIG_VALUE_TYPES.map((type) => ({
              value: type,
              label: t(`tenant.config.fields.type.${type}`, TYPE_FALLBACK_LABEL[type]),
            }))}
          />
        </div>
        <Button type="button" size="sm" onClick={addKey}>
          {t("tenant.config.fields.addKey", "Add key")}
        </Button>
      </div>
      {addError ? (
        <p role="alert" className="text-sm text-destructive">
          {addError}
        </p>
      ) : null}
    </div>
  );
}
