"use client";

import * as React from "react";
import { Permissions } from "@/shared/authorization/permissions";

import { humanizePermissionKey } from "@/shared/authorization";
import { useSessionStore } from "@/shared/stores/session.store";

export interface PermissionGroupSummary {
  id: string;
  label: string;
  keys: string[];
}

/**
 * Reads straight off the session (already loaded at bootstrap, same source `usePermissionCheck`
 * uses) rather than issuing a separate request — this app has no "fetch my own permissions"
 * endpoint distinct from the session/`/me` response (`services/auth/getCurrentUser.dev-adapter.ts`),
 * so there's nothing to load/error here the way the Angular reference's separate HTTP call has.
 *
 * Permission keys are grouped by module exactly like `PermissionScopePanel`'s read-only summary
 * (`humanizePermissionKey` — the one established local convention for turning a raw
 * `"module:action"` key into display copy), not the Angular reference's flat list — this app
 * already has that grouped-badge pattern, so the Next.js implementation follows the existing
 * architectural reference rather than the Angular UI verbatim.
 */
export function usePermissionsPanel() {
  const user = useSessionStore((state) => state.user);
  const roles = user?.roles ?? [];
  const permissionKeys = user?.permissions ?? [];
  const hasRoot = permissionKeys.includes(Permissions.Root);

  const groups: PermissionGroupSummary[] = Object.values(
    permissionKeys.reduce<Record<string, PermissionGroupSummary>>((acc, key) => {
      const { moduleId, moduleLabel } = humanizePermissionKey(key);
      acc[moduleId] ??= { id: moduleId, label: moduleLabel, keys: [] };
      acc[moduleId].keys.push(key);
      return acc;
    }, {}),
  );

  const [expandedRoles, setExpandedRoles] = React.useState<ReadonlySet<string>>(new Set());
  const toggleRole = (role: string) => {
    setExpandedRoles((current) => {
      const next = new Set(current);
      if (next.has(role)) next.delete(role);
      else next.add(role);
      return next;
    });
  };

  return {
    roles,
    groups,
    permissionCount: permissionKeys.length,
    hasRoot,
    isRoleExpanded: (role: string) => expandedRoles.has(role),
    toggleRole,
  };
}
