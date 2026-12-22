"use client";

import { useSessionStore } from "@/shared/stores/session.store";

export interface AccountRow {
  key: string;
  labelKey: string;
  labelFallback: string;
  value: string;
}

/**
 * Read-only identity from the session: the Auth account has no editable name/avatar fields and no
 * self-service profile endpoint exists (only admin-scoped `PUT /profiles/{userId}`), so nothing here
 * is editable — see docs/decisions/README.md's profile entry.
 */
export function useProfilePage() {
  const user = useSessionStore((state) => state.user);

  const accountRows: AccountRow[] = [];
  if (user) {
    accountRows.push({
      key: "name",
      labelKey: "profile.account.name",
      labelFallback: "Name",
      value: user.name,
    });
    if (user.email) {
      accountRows.push({
        key: "email",
        labelKey: "profile.account.email",
        labelFallback: "Email",
        value: user.email,
      });
    }
    if (user.roles.length > 0) {
      accountRows.push({
        key: "roles",
        labelKey: "profile.account.roles",
        labelFallback: "Roles",
        value: user.roles.join(", "),
      });
    }
  }

  return { user, accountRows };
}
