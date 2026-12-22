import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { AppPage } from "@/features/app";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <RequirePermission permission={Permissions.App.View}>
      <AppPage appId={id} />
    </RequirePermission>
  );
}
