"use client";

import { Button } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { ChangePasswordForm } from "@/features/profile/components/ProfilePage/ChangePasswordForm";
import { usePasswordSection } from "@/features/profile/components/ProfilePage/PasswordSection/usePasswordSection";

/**
 * Normal state shows a masked password + a "Change password" action; the form only appears once
 * the user asks for it, and Cancel returns here instead of leaving the form visibly reset in
 * place. Inline expand (not a dialog) — this page has no other dialog-based editing pattern for a
 * single, already-scoped `PageSection`, and the existing `ContentPanel` already provides the card
 * boundary a dialog would otherwise add.
 */
export function PasswordSection() {
  const { t } = useAppTranslation();
  const { isEditing, startEditing, stopEditing } = usePasswordSection();

  if (isEditing) {
    return <ChangePasswordForm onCancel={stopEditing} />;
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="grid gap-1">
        <p className="text-sm text-muted-foreground">{t("profile.password.current", "Current password")}</p>
        <p className="font-medium tracking-widest">{t("profile.password.maskedValue", "••••••••")}</p>
      </div>
      <Button type="button" variant="outline" onClick={startEditing}>
        {t("profile.password.submit", "Change password")}
      </Button>
    </div>
  );
}
