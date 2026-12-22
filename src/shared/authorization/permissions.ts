/** Permission keys the console checks, as the services define them: service, resource, action */
export const Permissions = {
  Root: "system:root",
  App: {
    View: "tenant-service:apps:view",
    Manage: "tenant-service:apps:manage",
  },
  Tenant: {
    View: "tenant-service:tenants:view",
    Manage: "tenant-service:tenants:manage",
  },
} as const;

/** Every key above, for catalogs that list them */
export const PERMISSION_VALUES: string[] = [
  Permissions.Root,
  Permissions.App.View,
  Permissions.App.Manage,
  Permissions.Tenant.View,
  Permissions.Tenant.Manage,
];
