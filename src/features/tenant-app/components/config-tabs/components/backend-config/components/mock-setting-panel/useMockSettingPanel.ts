"use client";

import { useEffect, useState } from "react";

/** Draft of a setting that has no backend yet: edits stay local and are lost on leaving */
export function useMockSettingPanel(
  initial: string,
  onDirtyChange: (dirty: boolean) => void,
) {
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [isSaved, setIsSaved] = useState(false);
  const isDirty = value !== saved;

  useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  return {
    value,
    onChange: (next: string) => {
      setValue(next);
      setIsSaved(false);
    },
    isDirty,
    isSaved,
    onSave: () => {
      setSaved(value);
      setIsSaved(true);
    },
    onDiscard: () => setValue(saved),
  };
}
