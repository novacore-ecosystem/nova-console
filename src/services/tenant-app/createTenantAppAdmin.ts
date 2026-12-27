import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `POST /tenancy/admin/tenant-apps/{id}/admins`, `tenant-service:tenants:invite-admin`. Invites a system admin, or sends a new code to one who has not accepted; returns the account id. */
export async function createTenantAppAdmin(
  tenantAppId: string,
  request: { email: string; name: string },
): Promise<string> {
  const response = await httpClient.post<ApiResponse<string>>(
    `/tenancy/admin/tenant-apps/${tenantAppId}/admins`,
    request,
  );
  return unwrapApiResponse(response);
}
