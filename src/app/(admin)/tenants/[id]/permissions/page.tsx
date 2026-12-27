import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { TenantPermissionPage } from "@/features/tenant-permission";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <RequirePermission permission={Permissions.Tenant.AssignPermission}>
      <TenantPermissionPage tenantId={id} />
    </RequirePermission>
  );
}
