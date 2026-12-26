/** Services that keep their data in a database of the tenant, with the code each one reports */
export const TENANT_SERVICE_OPTIONS = [
  { value: "account-service", label: "Account" },
  { value: "chat-service", label: "Chat" },
  { value: "content-service", label: "Content" },
  { value: "inventory-service", label: "Inventory" },
  { value: "product-service", label: "Product" },
  { value: "notification-service", label: "Notification" },
  { value: "storage-service", label: "Storage" },
  { value: "ai-service", label: "AI" },
];

/** Database engines a connection can use; each one has its own form in the connection dialog */
export const CONNECTION_ENGINES = [
  { value: "PostgreSql", label: "PostgreSQL", description: "Open-source relational database" },
] as const;

export type ConnectionEngine = (typeof CONNECTION_ENGINES)[number]["value"];

export const GROUP_MODES = ["service", "status", "none"] as const;

export type GroupMode = (typeof GROUP_MODES)[number];
