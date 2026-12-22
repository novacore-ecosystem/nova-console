import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { AppPage } from "@/features/app";

export default function Page() {
  return (
    <RequirePermission permission={Permissions.App.Manage}>
      <AppPage />
    </RequirePermission>
  );
}
