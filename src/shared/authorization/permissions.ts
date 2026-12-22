/** Permission keys the console checks, as the services define them */
export const Permissions = {
  Root: "system:root",
  App: {
    View: "app:view",
    Manage: "app:manage",
  },
  Tenant: {
    View: "tenant:view",
    Manage: "tenant:manage",
  },
  System: {
    MessagingView: "system:messaging-view",
    MessagingRequeue: "system:messaging-requeue",
  },
} as const;

/** Every key above, for catalogs that list them */
export const PERMISSION_VALUES: string[] = [
  Permissions.Root,
  Permissions.App.View,
  Permissions.App.Manage,
  Permissions.Tenant.View,
  Permissions.Tenant.Manage,
  Permissions.System.MessagingView,
  Permissions.System.MessagingRequeue,
];
