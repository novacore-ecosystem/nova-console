import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { TenantListPage } from "@/features/tenant";

export default function Page() {
  return (
    <RequirePermission permission={Permissions.Tenant.View}>
      <TenantListPage />
    </RequirePermission>
  );
}
