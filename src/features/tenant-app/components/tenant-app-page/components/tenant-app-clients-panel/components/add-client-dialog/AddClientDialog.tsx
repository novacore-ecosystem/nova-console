"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  FormActions,
  FormField,
  Input,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { useAddClientDialog } from "./useAddClientDialog";

export interface AddClientDialogProps {
  tenantAppId: string;
  onClose: () => void;
}

export function AddClientDialog({ tenantAppId, onClose }: AddClientDialogProps) {
  const { t } = useAppTranslation();
  const dialog = useAddClientDialog(tenantAppId, onClose);

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t("tenantApp.clients.addTitle", "Add a client key")}</DialogTitle>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (dialog.canSubmit) dialog.onSubmit();
          }}
        >
          <FormField label={t("tenantApp.clients.name", "Name")} htmlFor="tenant-app-client-name">
            <Input
              id="tenant-app-client-name"
              autoComplete="off"
              value={dialog.name}
              placeholder={t("tenantApp.clients.namePlaceholder", "e.g. Admin site")}
              onChange={(event) => dialog.onNameChange(event.target.value)}
            />
          </FormField>
          {dialog.errorMessage ? <p role="alert" className="text-sm text-destructive">{dialog.errorMessage}</p> : null}
          <FormActions>
            <Button type="button" variant="outline" onClick={onClose}>
              {t("common.actions.cancel", "Cancel")}
            </Button>
            <Button type="submit" loading={dialog.isSubmitting} disabled={!dialog.canSubmit}>
              {t("tenantApp.clients.create", "Create key")}
            </Button>
          </FormActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
