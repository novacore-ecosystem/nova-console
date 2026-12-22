/** English — the source of truth: `vi`/`zh-CN` are type-checked against this shape, so a missing key is a compile error. */
export const en = {
  app: {
    actions: {
      activate: "Activate",
      deactivate: "Deactivate",
    },
    create: {
      submit: "Create application",
      title: "New application",
    },
    delete: {
      description:
        '"{{name}}" will be permanently removed. Any account still assigned to it will no longer be able to log in through it.',
      title: "Delete application?",
    },
    description: "NovaCore's central administration console",
    detail: {
      notFound: "Application not found.",
      tabOverview: "Overview",
      tabTranslations: "Translations",
    },
    edit: {
      submit: "Save changes",
    },
    form: {
      code: "Code",
      codeHint: 'Lowercase snake_case, e.g. "storefront_web". Cannot be changed after creation.',
      name: "Name",
    },
    list: {
      description: "Manage the client applications accounts can log into.",
      empty: "No applications found.",
      loadError: "Failed to load applications.",
      newApp: "New application",
      searchPlaceholder: "Search by name or code",
      title: "Applications",
    },
    name: "Nova Console",
    overview: {
      createdAt: "Created",
      title: "Identity",
      updatedAt: "Updated",
    },
    status: {
      active: "Active",
      inactive: "Inactive",
    },
    table: {
      code: "Code",
      name: "Name",
      status: "Status",
    },
    translations: {
      description: "Description",
      displayName: "Display name",
      editTitle: "Edit translation — {{language}}",
      language: "Language",
      panelDescription: "Localized display name shown for this application, per language.",
      title: "Translations",
    },
  },
  auth: {
    accessDenied: {
      description: "You don't have permission to view this page.",
      title: "Access denied",
    },
    login: {
      email: "Email",
      password: "Password",
      passwordChanged: "Your password was changed. Please sign in again.",
      submit: "Sign in",
    },
  },
  common: {
    actions: {
      copied: "Copied",
      copy: "Copy",
      dismiss: "Dismiss",
      done: "Done",
    },
    columns: "Columns",
    filters: {
      advanced: "Filter",
    },
    sort: {
      advanced: "Sort",
    },
  },
  dashboard: {
    recentTenants: {
      loadError: "Failed to load tenants.",
      title: "Recent tenants",
      viewAll: "View all",
    },
    stats: {
      activeTenants: "Active tenants",
      inactiveTenants: "Inactive tenants",
      totalTenants: "Total tenants",
    },
    summary:
      "Manage tenants, tenant permission scopes, and subscriptions from the navigation on the left.",
  },
  deadLetter: {
    actions: {
      retry: "Retry",
      retryAll: "Retry all matching",
      retrySelected: "Retry {{count}} selected",
    },
    detail: {
      exception: "Error",
      headers: "Headers",
      loadError: "Failed to load this message.",
      operator: "Operator",
      payload: "Payload",
      result: "Result",
      retryHistory: "Retry history",
      retryNumber: "#",
      startedAt: "Started",
      title: "Dead-lettered message",
    },
    fields: {
      consumer: "Consumer",
      created: "Created",
      retryCount: "Retry count",
      topic: "Topic",
    },
    list: {
      description:
        "Inspect and requeue messages that failed processing across every backend service.",
      empty: "No dead-lettered messages found.",
      howToBody:
        "Pick a service, then search or filter to narrow down failed messages. Retry re-publishes a message through its normal pipeline — its outcome (succeeded or failed again) is only known once it's reprocessed, so recheck the list afterward.",
      howToTitle: "Managing dead letters",
      loadError: "Failed to load dead letters.",
      searchPlaceholder: "Search consumer or topic",
      title: "Dead Letters",
    },
    retryAll: {
      description:
        "Retries every dead-lettered message matching the current search/filter, up to 500 at a time. This cannot be undone.",
      title: "Retry all matching messages?",
    },
    summary: {
      skipped: "{{count}} skipped: {{reasons}}",
      text: "Retried {{total}}: {{succeeded}} succeeded, {{failed}} failed.",
    },
    table: {
      consumer: "Consumer",
      createdAt: "Created",
      lastError: "Last error",
      lastRetryAt: "Last retry",
      retryCount: "Retries",
      topic: "Topic",
    },
  },
  errors: {
    generic: "Something went wrong. Please try again.",
  },
  nav: {
    groups: {
      console: "Console",
      subscriptions: "Subscriptions",
      system: "System",
      tenants: "Tenants",
    },
    help: "Help",
    items: {
      allTenants: "All tenants",
      applications: "Applications",
      consoleLanguage: "Console Language",
      dashboard: "Dashboard",
      deadLetters: "Dead Letters",
      newTenant: "New tenant",
      packages: "Packages",
    },
    search: "Search…",
    settings: "Settings",
  },
  notification: {
    loadError: "Could not load notifications.",
  },
  profile: {
    account: {
      email: "Email",
      name: "Name",
      roles: "Roles",
      title: "Account",
    },
    avatar: {
      changeAction: "Change profile picture",
      dialogDescription: "Choose a previous picture or upload a new one.",
      dialogTitle: "Change profile picture",
      errors: {
        invalidFile: "Please choose an image file.",
      },
      historyEmpty: "No previous pictures yet.",
      historyTitle: "Previous pictures",
      uploadAction: "Upload new picture",
    },
    description: "Your account details and sign-in security.",
    password: {
      confirm: "Confirm new password",
      current: "Current password",
      description: "Choose a new password for your account.",
      errors: {
        confirmRequired: "Confirm your new password.",
        currentIncorrect: "The current password is incorrect.",
        currentRequired: "Enter your current password.",
        mismatch: "The passwords do not match.",
        newTooShort: "The new password must be at least 8 characters.",
        sameAsCurrent: "The new password must be different from the current password.",
      },
      hint: "At least 8 characters, different from your current password.",
      maskedValue: "••••••••",
      new: "New password",
      signOutNotice: "You will be signed out on every device after changing your password.",
      submit: "Change password",
      title: "Password",
    },
    permissions: {
      count: "{{count}} permissions",
      description: "Roles and permissions currently assigned to this account.",
      grantedDescription: "Permissions currently in effect for this account.",
      grantedEmpty: "No permissions granted yet.",
      grantedTitle: "Granted permissions",
      roleDetailComingSoon: "Per-role permission detail isn't available yet.",
      rolesDescription: "Roles assigned to your account.",
      rolesEmpty: "No roles assigned yet.",
      rolesTitle: "Roles",
      rootDescription: "Unrestricted system access — bypasses every other permission check.",
      rootTitle: "Root",
      title: "Permissions",
    },
    title: "Profile",
  },
  scope: {
    actions: {
      activate: "Activate",
      deactivate: "Deactivate",
    },
    activate: {
      description: '"{{name}}" will be activated.',
      title: "Activate scope?",
    },
    create: {
      submit: "Create scope",
      title: "New scope",
    },
    deactivate: {
      description: '"{{name}}" will be deactivated.',
      title: "Deactivate scope?",
    },
    edit: {
      submit: "Save changes",
      title: "Edit scope",
    },
    form: {
      code: "Code",
      codeHint: "Lowercase letters, numbers, and hyphens only.",
      description: "Description",
      name: "Name",
      noParent: "None (root)",
      parent: "Parent scope",
    },
    list: {
      description: "Branches, agencies, dealers, and regions for this tenant.",
      empty: "No scopes found.",
      loadError: "Failed to load scopes.",
      newScope: "New scope",
      title: "Scopes",
    },
    status: {
      active: "Active",
      inactive: "Inactive",
    },
    table: {
      code: "Code",
      name: "Name",
      path: "Path",
      status: "Status",
    },
  },
  settings: {
    appearance: {
      description:
        "Choose how the content area looks. Navigation stays on the NovaCore brand theme regardless of this setting.",
      modeDark: "Dark",
      modeLabel: "Mode",
      modeLight: "Light",
      title: "Theme",
    },
    description: "Manage how NovaCore Console looks and behaves for you.",
    language: {
      description: "Browse and override translation values used across the console.",
      goTo: "Open Console Language",
      title: "Console language",
    },
    tabAppearance: "Appearance",
    tabLanguage: "Language",
    title: "Settings",
  },
  subscription: {
    create: {
      submit: "Create package",
      title: "New package",
    },
    detail: {
      notFound: "Package not found.",
      tabHistory: "History",
      tabOverview: "Overview",
    },
    edit: {
      submit: "Save changes",
    },
    form: {
      description: "Description",
      group: "Group",
      name: "Name",
      noGroup: "No group",
      status: "Status",
      tags: "Tags",
    },
    group: {
      createTitle: "New group",
      deleteDescription: "Packages in this group become ungrouped. This cannot be undone.",
      deleteTitle: "Delete group?",
      description: "Organize packages by business domain/capability.",
      editTitle: "Edit group",
      empty: "No groups yet.",
      newGroup: "New group",
      title: "Package groups",
    },
    history: {
      changedAt: "When",
      changedBy: "Who",
      empty: "No history yet.",
      summary: "Change",
    },
    list: {
      description: "Manage NovaCore subscription packages.",
      empty: "No packages found.",
      loadError: "Failed to load packages.",
      manageGroups: "Groups",
      manageTags: "Tags",
      newPackage: "New package",
      searchPlaceholder: "Search by name",
      title: "Packages",
    },
    overview: {
      createdAt: "Created",
      title: "Identity",
      updatedAt: "Updated",
    },
    stats: {
      active: "Active",
      archived: "Archived",
      total: "Total packages",
    },
    status: {
      active: "Active",
      archived: "Archived",
    },
    table: {
      group: "Group",
      name: "Name",
      status: "Status",
      tags: "Tags",
    },
    tag: {
      createTitle: "New tag",
      deleteDescription: "Packages tagged with it lose the tag. This cannot be undone.",
      deleteTitle: "Delete tag?",
      description: "Used for classification, filtering, and discovery.",
      editTitle: "Edit tag",
      empty: "No tags yet.",
      newTag: "New tag",
      title: "Package tags",
    },
  },
  tenant: {
    actions: {
      disable: "Disable",
    },
    config: {
      description:
        "Raw per-locale configuration served to this tenant's own application. The default (fallback) configuration applies wherever a language has no override.",
      fallbackLabel: "Default (fallback)",
      fields: {
        addKey: "Add key",
        editAsJson: "Edit as JSON",
        empty: "No keys yet.",
        invalidJson: "This configuration isn't valid JSON, so it can't be shown as fields.",
        keyDuplicate: "A key with this name already exists.",
        keyRequired: "Key name is required.",
        newKeyName: "New key",
        newKeyType: "Type",
        nullValue: "null",
        removeKey: "Remove key",
        type: {
          boolean: "Boolean",
          null: "Null",
          number: "Number",
          string: "String",
        },
      },
      invalidJson: "Invalid JSON — fix the syntax before saving.",
      modeFields: "Fields",
      modeJson: "JSON",
      title: "Configuration",
    },
    create: {
      submit: "Create tenant",
      title: "New tenant",
    },
    secret: {
      enterNew: "Enter new value",
      keepCurrent: "Keep current value",
      newValue: "New value",
      confirmValue: "Confirm new value",
      mismatch: "Values do not match",
    },
    syncEvents: {
      open: "Sync events",
      title: "Sync events",
      neverRun: "Never run",
      statusSucceeded: "Succeeded",
      statusFailed: "Failed",
      runs: "Runs: {{count}}",
      rerun: "To run it again, use Initialize database. Seeding is safe to repeat.",
      code: {
        "tenant-initialize": "Initialize tenant data",
      },
    },
    connections: {
      initialize: "Initialize database",
      initRequested: "Initialization requested. Services apply it in the background.",
      statusSucceeded: "Connected",
      statusFailed: "Failed",
      statusUnchecked: "Not checked",
      check: "Check connection",
      failed: "Connection failed: {{error}}",
      hint: "PostgreSQL connection of one service for this tenant. The saved value is never shown again; to change it, enter a new one.",
      name: "Connection name",
      ok: "Connection works.",
      saved: "Saved. Check the connection before initializing the database.",
      service: "Service code",
      title: "Database connections",
      value: "New connection string",
    },
    delete: {
      description:
        '"{{name}}" will be permanently removed from the tenant list. This cannot be undone.',
      title: "Delete tenant?",
    },
    detail: {
      notFound: "Tenant not found.",
      tabConfiguration: "Configuration",
      tabConnections: "Connections",
      tabOverview: "Overview",
      tabPermissions: "Permission scope",
      tabScopes: "Scopes",
      tabSecurity: "Security",
      tabTranslations: "Translations",
    },
    disable: {
      description:
        '"{{name}}" will lose access immediately. It can only be re-enabled by contacting engineering — there is no self-service re-enable yet.',
      title: "Disable tenant?",
    },
    edit: {
      submit: "Save changes",
    },
    form: {
      code: "Code",
      codeHint: 'Lowercase snake_case, e.g. "acme_corp". Cannot be changed after creation.',
      faviconUrl: "Favicon URL",
      logoUrl: "Logo URL",
      name: "Name",
    },
    list: {
      description: "Manage NovaCore tenants.",
      empty: "No tenants found.",
      fields: {
        code: "Code",
        name: "Name",
        status: "Status",
      },
      howToBody:
        "Use search for a quick name/code match, or Filter and Sort for more precise criteria — including fields not shown as table columns. Use Columns to hide fields you don't need; your choice is remembered.",
      howToTitle: "Managing tenants",
      loadError: "Failed to load tenants.",
      newTenant: "New tenant",
      searchPlaceholder: "Search by name or code",
      title: "Tenants",
    },
    overview: {
      createdAt: "Created",
      none: "Not set",
      title: "Identity",
      updatedAt: "Updated",
      version: "Bootstrap version",
    },
    status: {
      active: "Active",
      inactive: "Inactive",
    },
    table: {
      code: "Code",
      name: "Name",
      status: "Status",
    },
    translations: {
      description:
        "Merged effective dictionary served to this tenant's own application, per language.",
      editJson: "Edit as JSON",
      editJsonDescription:
        "Bulk-replaces this language's dictionary content. Unspecified keys are preserved.",
      editJsonTitle: "Edit dictionary as JSON",
      editTitle: "Edit translation",
      title: "Translations",
    },
  },
  tenantClient: {
    actions: {
      rotate: "Rotate client key",
    },
    list: {
      description:
        "The pre-login client identification key (X-Tenant-Client-Key) this tenant's own application uses to resolve itself before a user logs in.",
      empty: "No keys found.",
      title: "Client key",
    },
    reveal: {
      description:
        "This key identifies the tenant's own application before login. It is not secret, but treat it as an identifier your systems rely on.",
      title: "Client key",
    },
    rotate: {
      description:
        "Every currently active client key for this tenant stops working immediately and one new key is issued. Anything using the old key (the tenant's own app, pre-login) must be updated with the new key right away.",
      revealDescription: "This key is shown only once and cannot be retrieved again.",
      revealTitle: "Save this key now",
      title: "Rotate this tenant's client key?",
    },
    status: {
      active: "Active",
      expired: "Expired",
      revoked: "Revoked",
    },
    table: {
      expiresAt: "Expires",
      key: "Key",
      name: "Name",
      noExpiry: "Never",
      reveal: "Reveal key",
      revokedAt: "Revoked",
      status: "Status",
    },
  },
  tenantPermission: {
    boundary: {
      description:
        "While off, {{name}}'s roles and users can be granted any platform permission — the scope below is saved but not yet enforced.",
      title: "Enforce this boundary",
    },
    page: {
      description:
        "Permissions Root has granted to {{name}} — its own roles and users can only ever be assigned from this set.",
      title: "Permission scope",
    },
    summary: {
      description: "What this tenant is currently permitted to use — granted by Root.",
      empty: "No permissions granted to this tenant yet.",
      loadError: "Failed to load permission scope.",
      manage: "Manage permissions",
      title: "Permission scope",
    },
  },
  translation: {
    actions: {
      reset: "Reset",
    },
    description: "Browse and override translation values.",
    edit: {
      defaultHint: 'Default: "{{value}}"',
      title: "Edit translation",
    },
    list: {
      empty: "No keys found.",
    },
    searchPlaceholder: "Search keys or values",
    table: {
      key: "Key",
      overridden: "Overridden",
      value: "Value",
    },
    title: "Localization",
  },
  userMenu: {
    darkTheme: "Switch to dark theme",
    lightTheme: "Switch to light theme",
    profile: "Profile",
  },
  validation: {
    invalidUrl: "Enter a valid URL",
    maxLength: "Must be {{max}} characters or fewer",
    minLength: "Must be at least {{min}} characters",
    slug: "Use lowercase letters, numbers, and hyphens only",
    snakeCase: 'Use lowercase snake_case — start with a letter, e.g. "{{example}}"',
  },
};
