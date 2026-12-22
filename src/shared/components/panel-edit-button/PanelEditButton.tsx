"use client";

import { Button } from "@novacore-ecosystem/frontend-next-shadcn";
import { Settings, X } from "lucide-react";

import { useAppTranslation } from "@/shared/i18n";

export interface PanelEditButtonProps {
  /** True while the panel is in edit mode; the button then closes it */
  isEditing: boolean;
  onToggle: () => void;
}

/** Gear at the top right of a panel body that switches that panel to edit mode */
export function PanelEditButton({ isEditing, onToggle }: PanelEditButtonProps) {
  const { t } = useAppTranslation();
  const label = isEditing
    ? t("common.actions.cancel", "Cancel")
    : t("common.actions.edit", "Edit");

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      {isEditing ? <X /> : <Settings />}
    </Button>
  );
}
