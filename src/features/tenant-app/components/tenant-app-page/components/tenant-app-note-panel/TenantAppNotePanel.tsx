"use client";

import { Button, Textarea } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { SectionCard } from "../../shared";
import { useTenantAppNotePanel } from "./useTenantAppNotePanel";

export interface TenantAppNotePanelProps {
  tenantAppId: string;
  note: string | null;
}

/** Operator text about this app of the tenant; it never reaches the app */
export function TenantAppNotePanel({ tenantAppId, note: storedNote }: TenantAppNotePanelProps) {
  const { t } = useAppTranslation();
  const { canManage, note, onNoteChange, isChanged, onSave, isSaving, isError } = useTenantAppNotePanel(
    tenantAppId,
    storedNote,
  );

  return (
    <SectionCard title={t("tenantApp.note.title", "Note")}>
      <Textarea
        rows={3}
        maxLength={500}
        value={note}
        disabled={!canManage}
        placeholder={t("tenantApp.note.placeholder", "Why this tenant has the app, contract details, anything worth remembering")}
        onChange={(event) => onNoteChange(event.target.value)}
      />
      {canManage ? (
        <div className="mt-3 flex items-center gap-3">
          <Button disabled={!isChanged || isSaving} loading={isSaving} onClick={onSave}>
            {t("tenantApp.note.save", "Save note")}
          </Button>
          {isError ? <p className="text-sm text-destructive">{t("tenantApp.note.error", "Could not save the note.")}</p> : null}
        </div>
      ) : null}
    </SectionCard>
  );
}
