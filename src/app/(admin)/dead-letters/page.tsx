import { Permissions } from "@/shared/authorization/permissions";
import { RequirePermission } from "@/features/auth";
import { DeadLetterListPage } from "@/features/dead-letter";

export default function Page() {
  return (
    <RequirePermission permission={Permissions.System.MessagingView}>
      <DeadLetterListPage />
    </RequirePermission>
  );
}
