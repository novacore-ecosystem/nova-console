import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { AppListPage } from "@/features/app";

export default function Page() {
  return (
    <RequirePermission permission={Permissions.App.View}>
      <AppListPage />
    </RequirePermission>
  );
}
