import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { AdminEmailState } from "./types";

/** `GET /tenancy/admin/tenant-apps/{id}/admins/email-check`, `tenant-service:tenants:invite-admin` */
export async function checkTenantAppAdminEmail(tenantAppId: string, email: string): Promise<AdminEmailState> {
  const response = await httpClient.get<ApiResponse<AdminEmailState>>(
    `/tenancy/admin/tenant-apps/${tenantAppId}/admins/email-check?email=${encodeURIComponent(email)}`,
  );
  return unwrapApiResponse(response);
}
