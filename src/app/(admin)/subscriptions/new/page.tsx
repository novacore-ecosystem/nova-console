import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { PackagePage } from "@/features/subscription";

export default function Page() {
  return (
    <RequirePermission permission={Permissions.Root}>
      <PackagePage />
    </RequirePermission>
  );
}
