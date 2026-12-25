"use client";

import { Button, ErrorState, FormActions, SkeletonList, Textarea } from "@novacore-ecosystem/frontend-next-shadcn";

import type { ConfigOwner } from "@/services/tenant-app";
import { useAppTranslation } from "@/shared/i18n";
import { SavedNotice } from "@/shared/components";
import { useJsonResource, type ResourcePart } from "@/features/tenant-app/components/tenant-app-page/useJsonResource";

export interface JsonResourcePanelProps {
  owner: ConfigOwner;
  tenantAppId: string;
  language: string;
  part: ResourcePart;
  onDirtyChange: (dirty: boolean) => void;
}

/** Edits one JSON part; the parent re-keys it per language so state never leaks between languages */
export function JsonResourcePanel({ owner, tenantAppId, language, part, onDirtyChange }: JsonResourcePanelProps) {
  const { t } = useAppTranslation();
  const r = useJsonResource(owner, tenantAppId, language, part, onDirtyChange);

  if (r.isLoading) return <SkeletonList rows={4} />;
  if (r.isError) return <ErrorState description={t("tenantApp.loadError", "Failed to load.")} onRetry={() => r.refetch()} />;

  return (
    <div className="grid gap-3">
      <Textarea
        rows={18}
        spellCheck={false}
        className="font-mono text-xs"
        value={r.text}
        onChange={(e) => r.setText(e.target.value)}
      />
      {r.parseError === "syntax" ? (
        <p className="text-sm text-destructive">{t("tenantApp.json.syntax", "Not valid JSON.")}</p>
      ) : null}
      {r.parseError === "object" ? (
        <p className="text-sm text-destructive">{t("tenantApp.json.object", "The root must be an object.")}</p>
      ) : null}
      <SavedNotice show={r.isSaved} label={t("common.saved", "Saved")} />
      {r.error ? (
        <p role="alert" className="text-sm text-destructive">
          {r.error}
        </p>
      ) : null}
      <FormActions>
        <Button type="button" variant="outline" disabled={!r.isDirty || r.isSaving} onClick={r.discard}>
          {t("tenantApp.discardChanges", "Discard changes")}
        </Button>
        <Button type="button" disabled={!r.canSave || r.isSaving} onClick={r.save}>
          {t("common.actions.save", "Save")}
        </Button>
      </FormActions>
    </div>
  );
}
