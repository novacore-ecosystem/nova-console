"use client";

import * as React from "react";
import { Upload } from "lucide-react";
import {
  Avatar,
  Button,
  cn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import {
  PENDING_UPLOAD_ID,
  type UseAvatarManagementResult,
} from "@/features/profile/components/profile-page/components/profile-avatar/useAvatarManagement";

export interface AvatarManagementDialogProps {
  manager: UseAvatarManagementResult;
}

/**
 * Facebook-style "choose from history or upload" picker. Clicking the current avatar opens this
 * instead of a file picker directly (see `ProfileAvatar`) — selecting either a previous picture or
 * a new file only stages a candidate; nothing is sent anywhere until "Save" (`manager.confirm`,
 * currently a TODO stub — no avatar backend exists, see `useAvatarManagement`).
 */
export function AvatarManagementDialog({ manager }: AvatarManagementDialogProps) {
  const { t } = useAppTranslation();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const {
    open,
    closeDialog,
    history,
    isHistoryLoading,
    selectedId,
    pendingPreviewUrl,
    selectHistoryEntry,
    selectFile,
    error,
    isSaving,
    hasSelection,
    confirm,
  } = manager;

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? undefined : closeDialog())}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("profile.avatar.dialogTitle", "Change profile picture")}</DialogTitle>
          <DialogDescription>
            {t("profile.avatar.dialogDescription", "Choose a previous picture or upload a new one.")}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div>
            <h3 className="mb-2 text-sm font-medium">{t("profile.avatar.historyTitle", "Previous pictures")}</h3>
            {isHistoryLoading ? null : history.length === 0 ? (
              <EmptyState
                description={t("profile.avatar.historyEmpty", "No previous pictures yet.")}
                className="p-6"
              />
            ) : (
              <div role="listbox" aria-label={t("profile.avatar.historyTitle", "Previous pictures")} className="flex flex-wrap gap-3">
                {history.map((entry) => {
                  const isSelected = selectedId === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => selectHistoryEntry(entry)}
                      className={cn(
                        "rounded-full ring-offset-2 ring-offset-background transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSelected ? "ring-2 ring-primary" : "ring-1 ring-border hover:ring-primary/50",
                      )}
                    >
                      <Avatar src={entry.url} alt="" className="h-14 w-14" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label={t("profile.avatar.uploadAction", "Upload new picture")}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) selectFile(file);
                event.target.value = "";
              }}
            />
            <div className="flex items-center gap-3">
              <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-4 w-4" />
                {t("profile.avatar.uploadAction", "Upload new picture")}
              </Button>
              {selectedId === PENDING_UPLOAD_ID && pendingPreviewUrl ? (
                <Avatar
                  src={pendingPreviewUrl}
                  alt=""
                  className="h-10 w-10 ring-2 ring-primary"
                />
              ) : null}
            </div>
          </div>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {t(error, "Please choose an image file.")}
            </p>
          ) : null}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={closeDialog} disabled={isSaving}>
            {t("common.actions.cancel", "Cancel")}
          </Button>
          <Button type="button" onClick={confirm} loading={isSaving} disabled={!hasSelection}>
            {t("common.actions.save", "Save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
