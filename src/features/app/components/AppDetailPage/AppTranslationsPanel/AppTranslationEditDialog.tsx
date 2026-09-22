"use client";

import { LOCALE_METADATA, type Locale } from "@novacore/frontend-foundation";
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FormField,
  Input,
  Textarea,
} from "@novacore/frontend-next-shadcn";

import { Form, useAppForm, useFormErrorText } from "@/shared/forms";
import { useAppTranslation } from "@/shared/i18n";
import { appTranslationSchema, type AppTranslationFormValues } from "@/features/app/app.schema";
import type { AppTranslationRow } from "@/features/app/components/AppDetailPage/AppTranslationsPanel/useAppTranslationsPanel";

export interface AppTranslationEditDialogProps {
  row: AppTranslationRow;
  isSaving: boolean;
  saveError: string | null;
  onClose: () => void;
  onSave: (values: AppTranslationFormValues) => void;
}

export function AppTranslationEditDialog({ row, isSaving, saveError, onClose, onSave }: AppTranslationEditDialogProps) {
  const { t } = useAppTranslation();
  const fieldError = useFormErrorText();
  const form = useAppForm(appTranslationSchema, {
    defaultValues: { displayName: row.displayName ?? "", description: row.description ?? "" },
  });
  const {
    register,
    formState: { errors },
  } = form;
  const languageLabel = LOCALE_METADATA[row.languageCode as Locale]?.nativeName ?? row.languageCode;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("app.translations.editTitle", `Edit translation — ${languageLabel}`, { language: languageLabel })}</DialogTitle>
        </DialogHeader>
        <Form form={form} onSubmit={onSave} className="grid gap-4">
          <FormField
            label={t("app.translations.displayName", "Display name")}
            htmlFor="displayName"
            error={fieldError(errors.displayName?.message)}
          >
            <Input id="displayName" invalid={!!errors.displayName} {...register("displayName")} />
          </FormField>
          <FormField
            label={t("app.translations.description", "Description")}
            htmlFor="description"
            error={fieldError(errors.description?.message)}
          >
            <Textarea id="description" {...register("description")} />
          </FormField>
          {saveError ? (
            <p role="alert" className="text-sm text-destructive">
              {saveError}
            </p>
          ) : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {t("common.actions.cancel", "Cancel")}
            </Button>
            <Button type="submit" loading={isSaving}>
              {t("common.actions.save", "Save")}
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
