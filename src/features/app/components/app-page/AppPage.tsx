"use client";

import { useRouter } from "next/navigation";
import { AdminBreadcrumb, ContentPanel, PageContainer, PageHeader } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { AppIdentityForm } from "@/features/app/shared/components/app-identity-form";
import { AppDetailPage } from "@/features/app/components/app-detail-page";

export interface AppPageProps {
  /** Absent ⇒ `action=insert`. Present ⇒ delegates to `AppDetailPage`, which resolves `detail`/`update` from the `?action=` query param. */
  appId?: string;
}

/**
 * Dispatches on the same insert/update/detail action architecture as `TenantPage` — insert
 * has no app to load yet, so it's handled directly here; detail/update both need a loaded
 * app and the tabbed shell, so they delegate to `AppDetailPage`.
 */
export function AppPage({ appId }: AppPageProps) {
  const { t } = useAppTranslation();
  const router = useRouter();

  if (!appId) {
    return (
      <PageContainer>
        <PageHeader
          title={t("app.create.title", "New application")}
          breadcrumb={
            <AdminBreadcrumb
              items={[
                { label: t("app.list.title", "Applications"), href: "/apps" },
                { label: t("app.create.title", "New application") },
              ]}
            />
          }
        />
        <ContentPanel>
          <AppIdentityForm
            mode="insert"
            onSuccess={(id) => router.push(`/apps/${id}`)}
            onCancel={() => router.push("/apps")}
          />
        </ContentPanel>
      </PageContainer>
    );
  }

  return <AppDetailPage appId={appId} />;
}
