"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Runs a navigation (tab or language switch) right away when nothing is edited, otherwise holds it
 * until the user confirms to drop the edits. Several editors on one page report under their own key.
 */
export function useDiscardGuard() {
  const dirtyKeys = useRef(new Set<string>());
  const reporters = useRef(new Map<string, (dirty: boolean) => void>());
  const [pending, setPending] = useState<(() => void) | null>(null);

  const dirtyOf = useCallback((key: string) => {
    let reporter = reporters.current.get(key);
    if (!reporter) {
      reporter = (dirty: boolean) => {
        if (dirty) dirtyKeys.current.add(key);
        else dirtyKeys.current.delete(key);
      };
      reporters.current.set(key, reporter);
    }
    return reporter;
  }, []);

  const request = useCallback((action: () => void) => {
    if (dirtyKeys.current.size === 0) action();
    else setPending(() => action);
  }, []);

  return {
    dirtyOf,
    request,
    isConfirming: pending !== null,
    confirm: () => {
      const action = pending;
      dirtyKeys.current.clear();
      setPending(null);
      action?.();
    },
    cancel: () => setPending(null),
  };
}
