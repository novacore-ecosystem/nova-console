/** Permission keys the console checks, as the services define them: service, resource, action */
export const Permissions = {
  Root: "system:root",
  App: {
    View: "tenant-service:apps:view",
    Create: "tenant-service:apps:create",
    Update: "tenant-service:apps:update",
    CreateClient: "tenant-service:apps:create-client",
    RevokeClient: "tenant-service:apps:revoke-client",
  },
  Tenant: {
    View: "tenant-service:tenants:view",
    Create: "tenant-service:tenants:create",
    Update: "tenant-service:tenants:update",
    Initialize: "tenant-service:tenants:initialize",
    AssignPermission: "tenant-service:tenants:assign-permission",
    ViewConnections: "tenant-service:tenants:view-connections",
    UpdateConnections: "tenant-service:tenants:update-connections",
    InviteAdmin: "tenant-service:tenants:invite-admin",
    CreateClient: "tenant-service:tenants:create-client",
    RevokeClient: "tenant-service:tenants:revoke-client",
  },
} as const;

/** Every key above, for catalogs that list them */
export const PERMISSION_VALUES: string[] = [
  Permissions.Root,
  ...Object.values(Permissions.App),
  ...Object.values(Permissions.Tenant),
];
