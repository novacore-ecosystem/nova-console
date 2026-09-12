/**
 * DEV ADAPTER — isolated by design, mirrors the pattern in `services/scope/scope.dev-adapter.ts`
 * (see docs/decisions/README.md). Unlike Scope, there isn't even a backend **domain model**
 * for "permissions granted to a tenant" — the backend only has the flat global Permissions
 * catalog plus Role CRUD (see docs/reference/domain-mapping.md: "no Tenant or Scope keys
 * exist" refers to the catalog itself, and there's no separate grant/scope entity either).
 * This is a purely frontend-forward construct — the UI-only half of the Root → Tenant
 * permission-scope rule — until/unless the backend adds a real tenant-permission-grant
 * entity and endpoints. MUST be replaced with real service calls at that point.
 */

const grantsByTenant = new Map<string, string[]>();

export async function getTenantPermissionScope(tenantId: string): Promise<string[]> {
  return grantsByTenant.get(tenantId) ?? [];
}

/**
 * Applies an explicit `{ grant, revoke }` delta rather than replacing the tenant's full grant
 * set — matches `@novacore/frontend-next-shadcn`'s `PermissionAssignmentService.assignPermissions`
 * contract exactly (see its docs' "Grant/revoke semantics" section), which this dev adapter backs
 * via `features/tenant-permission/api/tenant-permission-assignment.service.ts`. Root's scope here
 * is the entire platform catalog, so there's no "outside scope" id to worry about in practice —
 * this still matters for correctness under concurrent edits (two tabs granting different keys) and
 * for staying byte-for-byte consistent with the same safety contract the Role/Position/User side of
 * the model uses.
 */
export async function mutateTenantPermissionScope(
  tenantId: string,
  { grant, revoke }: { grant: string[]; revoke: string[] },
): Promise<string[]> {
  const current = new Set(grantsByTenant.get(tenantId) ?? []);
  for (const key of revoke) current.delete(key);
  for (const key of grant) current.add(key);
  const next = [...current];
  grantsByTenant.set(tenantId, next);
  return next;
}
