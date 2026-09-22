"use client";

import {
  AdminBreadcrumb,
  ContentPanel,
  PageContainer,
  PageHeader,
  PageSection,
} from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { ChangePasswordForm } from "@/features/profile/components/ProfilePage/ChangePasswordForm";
import { useProfilePage } from "@/features/profile/components/ProfilePage/useProfilePage";

export function ProfilePage() {
  const { t } = useAppTranslation();
  const { accountRows } = useProfilePage();

  return (
    <PageContainer>
      <PageHeader
        title={t("profile.title", "Profile")}
        description={t("profile.description", "Your account details and sign-in security.")}
        breadcrumb={<AdminBreadcrumb items={[{ label: t("profile.title", "Profile") }]} />}
      />
      <div className="grid gap-6">
        <PageSection title={t("profile.account.title", "Account")}>
          <ContentPanel>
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
          title={t("profile.password.title", "Change password")}
          description={t("profile.password.description", "Choose a new password for your account.")}
        >
          <ContentPanel>
            <ChangePasswordForm />
          </ContentPanel>
        </PageSection>
      </div>
    </PageContainer>
  );
}
