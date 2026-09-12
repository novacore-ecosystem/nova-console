"use client";

import { useEffect, useRef, useState } from "react";

const COPIED_RESET_MS = 1500;

/** Pure frontend reveal — PublicKey is already sent unmasked over the wire (not a secret, see TenantClientSummaryResponse's doc comment); masking is a UI convention only. */
export function useTenantClientKeyCell(publicKey: string) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const onCopy = async () => {
    await navigator.clipboard.writeText(publicKey);
    setCopied(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS);
  };

  return {
    open,
    setOpen,
    openDialog: () => setOpen(true),
    copied,
    onCopy,
  };
}
