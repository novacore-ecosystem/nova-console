"use client";

import { useState } from "react";

import { toBytes, toDraft, type SizeUnit } from "./size-input.utils";

export function useSizeInput(
  value: number | null,
  onChange: (bytes: number | null) => void) {
  const [draft, setDraft] = useState(() => toDraft(value));
  // A value set from outside wins over what was typed
  const current = draft.bytes === value ? draft : toDraft(value);

  const change = (text: string, unit: SizeUnit) => {
    const bytes = toBytes(text, unit);
    setDraft({ bytes, text, unit });
    onChange(bytes);
  };

  return {
    text: current.text,
    unit: current.unit,
    onTextChange: (text: string) => change(text, current.unit),
    onUnitChange: (unit: SizeUnit) => change(current.text, unit),
  };
}
