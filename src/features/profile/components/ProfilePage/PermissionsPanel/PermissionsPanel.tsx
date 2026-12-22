"use client";

import { ChevronRight, Crown } from "lucide-react";
import { Badge, cn, ContentPanel, EmptyState } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { usePermissionsPanel } from "@/features/profile/components/ProfilePage/PermissionsPanel/usePermissionsPanel";

/**
 * Roles and granted permissions currently assigned to this account. Mapped from the Angular
 * reference's `personal-information` page (`PersonalInformationComponent` — hero + roles card +
 * permissions card): same two-card information hierarchy (roles, then granted permissions), same
 * "Root bypasses everything" callout and same honest "detail not available yet" placeholder on an
 * expanded role (the Angular reference has no real per-role permission breakdown either — its
 * expand only reveals that same placeholder, so this isn't a functional reduction, just a faithful
 * port). Adapted to this app's own `PermissionScopePanel` grouped-badge convention for the
 * permission list instead of Angular's flat `<ul>`.
 */
export function PermissionsPanel() {
  const { t } = useAppTranslation();
  const { roles, groups, permissionCount, hasRoot, isRoleExpanded, toggleRole } = usePermissionsPanel();

  return (
    <div className="grid gap-4">
      <ContentPanel>
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-medium">{t("profile.permissions.rolesTitle", "Roles")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("profile.permissions.rolesDescription", "Roles assigned to your account.")}
            </p>
          </div>
        </div>
        {roles.length === 0 ? (
          <EmptyState description={t("profile.permissions.rolesEmpty", "No roles assigned yet.")} />
        ) : (
          <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {roles.map((role) => {
              const expanded = isRoleExpanded(role);
              return (
                <div key={role}>
                  <button
                    type="button"
                    onClick={() => toggleRole(role)}
                    aria-expanded={expanded}
                    className="flex w-full items-center gap-2 p-3 text-left hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  >
                    <ChevronRight className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", expanded && "rotate-90")} />
                    <Badge variant="outline">{role}</Badge>
                  </button>
                  {expanded ? (
                    <div className="px-3 pb-3 pl-9 text-sm text-muted-foreground">
                      {t("profile.permissions.roleDetailComingSoon", "Per-role permission detail isn't available yet.")}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </ContentPanel>

      <ContentPanel>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-medium">{t("profile.permissions.grantedTitle", "Granted permissions")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("profile.permissions.grantedDescription", "Permissions currently in effect for this account.")}
            </p>
          </div>
          <Badge variant="secondary">{t("profile.permissions.count", "{{count}} permissions", { count: permissionCount })}</Badge>
        </div>

        {hasRoot ? (
          <div className="mb-3 flex items-start gap-3 rounded-lg border border-warning/40 bg-warning/10 p-3">
            <Crown className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
            <div>
              <p className="text-sm font-semibold">{t("profile.permissions.rootTitle", "Root")}</p>
              <p className="text-sm text-muted-foreground">
                {t(
                  "profile.permissions.rootDescription",
                  "Unrestricted system access — bypasses every other permission check.",
                )}
              </p>
            </div>
          </div>
        ) : null}

        {groups.length === 0 ? (
          <EmptyState description={t("profile.permissions.grantedEmpty", "No permissions granted yet.")} />
        ) : (
          <div className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {groups.map((group) => (
              <div key={group.id} className="flex flex-wrap items-center gap-1.5 p-3 text-sm">
                <span className="font-medium">{group.label}</span>
                {group.keys.map((key) => (
                  <Badge key={key} variant="secondary">
                    {key}
                  </Badge>
                ))}
              </div>
            ))}
          </div>
        )}
      </ContentPanel>
    </div>
  );
}
