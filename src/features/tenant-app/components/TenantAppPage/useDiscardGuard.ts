"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Runs a navigation (tab or language switch) right away when nothing is edited, otherwise holds it
 * until the user confirms to drop the edits.
 */
export function useDiscardGuard() {
  const dirtyRef = useRef(false);
  const [pending, setPending] = useState<(() => void) | null>(null);

  const setDirty = useCallback((dirty: boolean) => {
    dirtyRef.current = dirty;
  }, []);

  const request = useCallback((action: () => void) => {
    if (!dirtyRef.current) action();
    else setPending(() => action);
  }, []);

  return {
    setDirty,
    request,
    isConfirming: pending !== null,
    confirm: () => {
      const action = pending;
      dirtyRef.current = false;
      setPending(null);
      action?.();
    },
    cancel: () => setPending(null),
  };
}
