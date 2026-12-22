"use client";

import * as React from "react";

import type { AvatarHistoryEntry } from "@/features/profile/avatar.types";

/** Sentinel `selectedId` for "the file just picked in this dialog session", distinct from any real `AvatarHistoryEntry.id`. */
const PENDING_UPLOAD_ID = "__pending-upload__";

/**
 * No avatar-history endpoint exists yet (see `docs/decisions/README.md`'s profile entry — the Auth
 * `Account` has no avatar field at all today). Returns an honest empty list rather than inventing
 * sample data, so the "Previous pictures" section renders its real empty state. Swap the body for a
 * real query (`features/profile/api/profile.queries.ts`-style) once `GET` avatar history exists —
 * `ProfileAvatar`/`AvatarManagementDialog` don't need to change, they already render off this shape.
 */
function useAvatarHistory(): { history: AvatarHistoryEntry[]; isLoading: boolean } {
  return { history: [], isLoading: false };
}

export interface UseAvatarManagementResult {
  open: boolean;
  openDialog: () => void;
  closeDialog: () => void;
  history: AvatarHistoryEntry[];
  isHistoryLoading: boolean;
  /** A history entry's id, `PENDING_UPLOAD_ID` for a freshly-picked file, or `null` for "nothing selected". */
  selectedId: string | null;
  /** Preview for the pending upload only — `null` when the current selection is a history entry (its own `url` is used directly). */
  pendingPreviewUrl: string | null;
  selectHistoryEntry: (entry: AvatarHistoryEntry) => void;
  /** Validates the file is an image (the only documented constraint — nothing else is specified anywhere in this project) and stages it as the pending selection. */
  selectFile: (file: File) => void;
  error: string | null;
  isSaving: boolean;
  hasSelection: boolean;
  confirm: () => Promise<void>;
}

export function useAvatarManagement(): UseAvatarManagementResult {
  const { history, isLoading: isHistoryLoading } = useAvatarHistory();

  const [open, setOpen] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [pendingFile, setPendingFile] = React.useState<File | null>(null);
  const [pendingPreviewUrl, setPendingPreviewUrl] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isSaving, setIsSaving] = React.useState(false);

  const revokePendingPreview = React.useCallback(() => {
    setPendingPreviewUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
  }, []);

  // The object URL is only valid for this component's lifetime — release it on unmount too, not just on replace/cancel.
  React.useEffect(() => () => revokePendingPreview(), [revokePendingPreview]);

  const resetSelection = React.useCallback(() => {
    setSelectedId(null);
    setPendingFile(null);
    setError(null);
    revokePendingPreview();
  }, [revokePendingPreview]);

  const openDialog = React.useCallback(() => {
    resetSelection();
    setOpen(true);
  }, [resetSelection]);

  const closeDialog = React.useCallback(() => {
    resetSelection();
    setOpen(false);
  }, [resetSelection]);

  const selectHistoryEntry = React.useCallback(
    (entry: AvatarHistoryEntry) => {
      setPendingFile(null);
      setError(null);
      revokePendingPreview();
      setSelectedId(entry.id);
    },
    [revokePendingPreview],
  );

  const selectFile = React.useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        setError("profile.avatar.errors.invalidFile");
        return;
      }
      revokePendingPreview();
      setError(null);
      setPendingFile(file);
      setSelectedId(PENDING_UPLOAD_ID);
      setPendingPreviewUrl(URL.createObjectURL(file));
    },
    [revokePendingPreview],
  );

  const confirm = React.useCallback(async () => {
    if (!selectedId) return;
    setIsSaving(true);
    try {
      // TODO: connect to the backend avatar upload/selection API once one exists.
      // - selectedId === PENDING_UPLOAD_ID -> upload `pendingFile` (multipart), then set the
      //   returned avatar as current.
      // - otherwise -> call the "set active avatar" endpoint with the chosen history entry's id.
      // Neither endpoint exists today (see docs/decisions/README.md) — intentionally a no-op so
      // this dialog never pretends a selection was persisted.
      void pendingFile;
      closeDialog();
    } finally {
      setIsSaving(false);
    }
  }, [selectedId, pendingFile, closeDialog]);

  return {
    open,
    openDialog,
    closeDialog,
    history,
    isHistoryLoading,
    selectedId,
    pendingPreviewUrl,
    selectHistoryEntry,
    selectFile,
    error,
    isSaving,
    hasSelection: selectedId !== null,
    confirm,
  };
}

export { PENDING_UPLOAD_ID };
