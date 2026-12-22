"use client";

import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  FormActions,
  FormField,
  Select,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { LoadUnavailable } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useLinkAppDialog } from "./useLinkAppDialog";

export interface LinkAppDialogProps {
  tenantId: string;
  linkedAppCodes: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LinkAppDialog({ tenantId, linkedAppCodes, open, onOpenChange }: LinkAppDialogProps) {
  const { t } = useAppTranslation();
  const dialog = useLinkAppDialog(tenantId, linkedAppCodes, () => onOpenChange(false));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t("tenant.apps.linkTitle", "Link an app")}</DialogTitle>
        </DialogHeader>

        {dialog.isUnavailable ? (
          <LoadUnavailable onRetry={dialog.onReload} />
        ) : (
          <div className="grid gap-4">
            <FormField
              label={t("tenant.apps.linkField", "Application")}
              htmlFor="link-app"
              description={
                dialog.options.length === 0 && !dialog.isLoading
                  ? t("tenant.apps.linkNone", "Every active app is already linked.")
                  : undefined
              }
            >
              <Select
                value={dialog.appId}
                onValueChange={dialog.onAppChange}
                options={dialog.options}
                placeholder={t("tenant.apps.linkPlaceholder", "Choose an app")}
              />
            </FormField>
            {dialog.errorMessage ? (
              <p role="alert" className="text-sm text-destructive">
                {dialog.errorMessage}
              </p>
            ) : null}
            <FormActions>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                {t("common.actions.cancel", "Cancel")}
              </Button>
              <Button
                type="button"
                loading={dialog.isSubmitting}
                disabled={!dialog.appId}
                onClick={dialog.onSubmit}
              >
                {t("tenant.apps.link", "Link app")}
              </Button>
            </FormActions>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
