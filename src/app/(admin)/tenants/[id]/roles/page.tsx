import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { TenantRolePage } from "@/features/tenant-role";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <RequirePermission permission={Permissions.Tenant.Manage}>
      <TenantRolePage tenantId={id} />
    </RequirePermission>
  );
}
