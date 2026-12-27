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
import { useAddAdminDialog } from "./useAddAdminDialog";

export interface AddAdminDialogProps {
  tenantAppId: string;
  onClose: () => void;
}

export function AddAdminDialog({ tenantAppId, onClose }: AddAdminDialogProps) {
  const { t } = useAppTranslation();
  const dialog = useAddAdminDialog(tenantAppId, onClose);

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t("tenantApp.admins.addTitle", "Add a system admin")}</DialogTitle>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            dialog.onSubmit();
          }}
        >
          <FormField label={t("tenantApp.admins.email", "Email")} htmlFor="admin-email">
            <Input
              id="admin-email"
              type="email"
              autoComplete="off"
              value={dialog.email}
              onChange={(event) => dialog.onEmailChange(event.target.value)}
            />
          </FormField>
          {dialog.state ? (
            <p role="status" className={dialog.canInvite ? "text-sm text-muted-foreground" : "text-sm text-destructive"}>
              {t(`tenantApp.admins.check.${dialog.state}`, dialog.state)}
            </p>
          ) : null}
          {dialog.state === "Available" ? (
            <FormField label={t("tenantApp.admins.name", "Name")} htmlFor="admin-name">
              <Input
                id="admin-name"
                autoComplete="off"
                maxLength={200}
                value={dialog.name}
                onChange={(event) => dialog.onNameChange(event.target.value)}
              />
            </FormField>
          ) : null}
          {dialog.errorMessage ? <p role="alert" className="text-sm text-destructive">{dialog.errorMessage}</p> : null}
          <FormActions>
            <Button type="button" variant="outline" onClick={onClose}>
              {t("common.actions.cancel", "Cancel")}
            </Button>
            {dialog.canInvite ? (
              <Button type="submit" loading={dialog.isInviting}>
                {dialog.state === "Invited"
                  ? t("tenantApp.admins.resend", "Resend invitation")
                  : t("tenantApp.admins.invite", "Send invitation")}
              </Button>
            ) : (
              <Button type="submit" loading={dialog.isChecking} disabled={!dialog.canCheck}>
                {t("tenantApp.admins.checkEmail", "Check email")}
              </Button>
            )}
          </FormActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
