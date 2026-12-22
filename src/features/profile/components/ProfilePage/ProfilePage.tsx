"use client";

import {
  AdminBreadcrumb,
  ContentPanel,
  PageContainer,
  PageHeader,
  PageSection,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { PasswordSection } from "@/features/profile/components/ProfilePage/PasswordSection";
import { PermissionsPanel } from "@/features/profile/components/ProfilePage/PermissionsPanel";
import { ProfileAvatar } from "@/features/profile/components/ProfilePage/ProfileAvatar";
import { useProfilePage } from "@/features/profile/components/ProfilePage/useProfilePage";

export function ProfilePage() {
  const { t } = useAppTranslation();
  const { user, accountRows } = useProfilePage();

  return (
    <PageContainer>
      <PageHeader
        title={t("profile.title", "Profile")}
        description={t("profile.description", "Your account details and sign-in security.")}
        breadcrumb={<AdminBreadcrumb items={[{ label: t("profile.title", "Profile") }]} />}
      />
      <div className="grid gap-6">
        <PageSection title={t("profile.account.title", "Account")}>
          <ContentPanel className="grid gap-6">
            {user ? (
              <ProfileAvatar name={user.name} avatarUrl={user.avatarUrl} roles={user.roles} />
            ) : null}
            <dl className="grid grid-cols-2 gap-x-8 gap-y-5 text-sm md:grid-cols-3">
              {accountRows.map((row) => (
                <div key={row.key} className="grid gap-1">
                  <dt className="text-muted-foreground">{t(row.labelKey, row.labelFallback)}</dt>
                  <dd className="font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </ContentPanel>
        </PageSection>
        <PageSection
          title={t("profile.password.title", "Password")}
          description={t("profile.password.description", "Choose a new password for your account.")}
        >
          <ContentPanel>
            <PasswordSection />
          </ContentPanel>
        </PageSection>
        <PageSection
          title={t("profile.permissions.title", "Permissions")}
          description={t(
            "profile.permissions.description",
            "Roles and permissions currently assigned to this account.",
          )}
        >
          <PermissionsPanel />
        </PageSection>
      </div>
    </PageContainer>
  );
}
