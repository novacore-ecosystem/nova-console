"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { AppIdentityForm } from "@/features/app/shared/components/app-identity-form";
import { useAppCreateDialog } from "./useAppCreateDialog";

export interface AppCreateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Basic identity only; everything else is patched later from the app detail */
export function AppCreateDialog({ open, onOpenChange }: AppCreateDialogProps) {
  const { t } = useAppTranslation();
  const { onCreated } = useAppCreateDialog(() => onOpenChange(false));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("app.create.title", "New application")}</DialogTitle>
        </DialogHeader>
        <AppIdentityForm mode="insert" onSuccess={onCreated} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
