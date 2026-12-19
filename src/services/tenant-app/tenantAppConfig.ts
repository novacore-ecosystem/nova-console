import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { RegistrationSettings, ResourceDto, TenantAppDetailDto } from "@/services/tenant-app/types";

const base = (id: string) => `/tenancy/admin/tenant-apps/${id}`;

/** `GET /tenancy/admin/tenant-apps/{id}`, `tenant:view`. */
export async function getTenantApp(id: string): Promise<TenantAppDetailDto> {
  const response = await httpClient.get<ApiResponse<TenantAppDetailDto>>(base(id));
  return unwrapApiResponse(response);
}

/** `PATCH .../settings/registration`, `tenant:manage`. A null or missing property keeps the stored value. */
export async function patchRegistration(id: string, patch: RegistrationSettings): Promise<void> {
  const response = await httpClient.patch<ApiResponse<unknown>>(`${base(id)}/settings/registration`, patch);
  unwrapApiResponse(response);
}

/** `DELETE .../settings/registration`, `tenant:manage`. The level above decides again. */
export async function resetRegistration(id: string): Promise<void> {
  const response = await httpClient.delete<ApiResponse<unknown>>(`${base(id)}/settings/registration`);
  unwrapApiResponse(response);
}

/** `GET .../resources?language`, `tenant:view`. No language reads the fallback. */
export async function getResource(id: string, language: string | null): Promise<ResourceDto> {
  const response = await httpClient.get<ApiResponse<ResourceDto>>(`${base(id)}/resources`, {
    query: { language: language ?? undefined },
  });
  return unwrapApiResponse(response);
}

/** `PATCH .../resources?language`, `tenant:manage`. Objects merge, a null removes its key. */
export async function mergeResource(
  id: string,
  language: string | null,
  patch: { configuration?: object; dictionary?: object },
): Promise<void> {
  const response = await httpClient.patch<ApiResponse<unknown>>(`${base(id)}/resources`, patch, {
    query: { language: language ?? undefined },
  });
  unwrapApiResponse(response);
}
