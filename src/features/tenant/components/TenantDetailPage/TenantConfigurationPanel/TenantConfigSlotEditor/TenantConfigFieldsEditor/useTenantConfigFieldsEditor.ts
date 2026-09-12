"use client";

import { useMemo, useState } from "react";

import { useAppTranslation } from "@/shared/i18n";

export type TenantConfigValueType = "string" | "number" | "boolean" | "null" | "object";

export interface TenantConfigFieldRow {
  key: string;
  value: unknown;
  type: TenantConfigValueType;
}

export const ADDABLE_CONFIG_VALUE_TYPES: readonly Exclude<TenantConfigValueType, "object">[] = [
  "string",
  "number",
  "boolean",
  "null",
];

function inferType(value: unknown): TenantConfigValueType {
  if (value === null) return "null";
  if (typeof value === "number") return "number";
  if (typeof value === "boolean") return "boolean";
  if (typeof value === "object") return "object";
  return "string";
}

function defaultValueFor(type: Exclude<TenantConfigValueType, "object">): unknown {
  switch (type) {
    case "number":
      return 0;
    case "boolean":
      return false;
    case "null":
      return null;
    default:
      return "";
  }
}

export interface UseTenantConfigFieldsEditorArgs {
  text: string;
  onChangeText: (text: string) => void;
}

/**
 * Shallow top-level key/value lens over the same JSON text the JSON-mode Textarea edits —
 * intentionally not a recursive tree editor (see task scope). Every edit re-serializes the
 * whole object back through `onChangeText`, so Fields and JSON modes never drift apart.
 */
export function useTenantConfigFieldsEditor({ text, onChangeText }: UseTenantConfigFieldsEditorArgs) {
  const { t } = useAppTranslation();
  const [newKeyName, setNewKeyNameState] = useState("");
  const [newKeyType, setNewKeyType] = useState<Exclude<TenantConfigValueType, "object">>("string");
  const [addError, setAddError] = useState<string | null>(null);

  const parsed = useMemo<Record<string, unknown> | null>(() => {
    try {
      const value: unknown = JSON.parse(text.trim() === "" ? "{}" : text);
      return value !== null && typeof value === "object" && !Array.isArray(value)
        ? (value as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }, [text]);

  const rows = useMemo<TenantConfigFieldRow[]>(() => {
    if (!parsed) return [];
    return Object.entries(parsed).map(([key, value]) => ({ key, value, type: inferType(value) }));
  }, [parsed]);

  const writeObject = (next: Record<string, unknown>) => {
    onChangeText(JSON.stringify(next, null, 2));
  };

  const updateValue = (key: string, value: unknown) => {
    if (!parsed) return;
    writeObject({ ...parsed, [key]: value });
  };

  const removeKey = (key: string) => {
    if (!parsed) return;
    const next = { ...parsed };
    delete next[key];
    writeObject(next);
  };

  const setNewKeyName = (value: string) => {
    setNewKeyNameState(value);
    if (addError) setAddError(null);
  };

  const addKey = () => {
    const name = newKeyName.trim();
    if (!name) {
      setAddError(t("tenant.config.fields.keyRequired", "Key name is required."));
      return;
    }
    if (parsed && Object.prototype.hasOwnProperty.call(parsed, name)) {
      setAddError(t("tenant.config.fields.keyDuplicate", "A key with this name already exists."));
      return;
    }
    writeObject({ ...(parsed ?? {}), [name]: defaultValueFor(newKeyType) });
    setNewKeyNameState("");
    setNewKeyType("string");
    setAddError(null);
  };

  const editNullAsText = (key: string) => updateValue(key, "");

  return {
    isValid: parsed !== null,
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
  };
}
