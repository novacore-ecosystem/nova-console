"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { TenantIdentityForm } from "@/features/tenant/shared/components/tenant-identity-form";
import { useTenantCreateDialog } from "./useTenantCreateDialog";

export interface TenantCreateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Basic identity only; everything else is patched later from the tenant detail */
export function TenantCreateDialog({ open, onOpenChange }: TenantCreateDialogProps) {
  const { t } = useAppTranslation();
  const { onCreated } = useTenantCreateDialog(() => onOpenChange(false));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("tenant.create.title", "New tenant")}</DialogTitle>
        </DialogHeader>
        <TenantIdentityForm mode="insert" onSuccess={onCreated} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
