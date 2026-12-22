import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { TenantAppPage } from "@/features/tenant-app";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <RequirePermission permission={Permissions.Tenant.View}>
      <TenantAppPage tenantAppId={id} />
    </RequirePermission>
  );
}
