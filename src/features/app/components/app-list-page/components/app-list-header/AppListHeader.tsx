import Link from "next/link";
import { AdminBreadcrumb, Button, PageHeader } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";

export function AppListHeader() {
  const { t } = useAppTranslation();

  return (
    <PageHeader
      title={t("app.list.title", "Applications")}
      description={t("app.list.description", "Manage the client applications accounts can log into.")}
      breadcrumb={<AdminBreadcrumb items={[{ label: t("app.list.title", "Applications") }]} />}
      actions={
        <Button asChild>
          <Link href="/apps/new">{t("app.list.newApp", "New application")}</Link>
        </Button>
      }
    />
  );
}
