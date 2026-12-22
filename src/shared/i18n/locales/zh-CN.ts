import type { DictionaryShape } from "./shape";
import type { en } from "./en";

/** Simplified Chinese translation of `en.ts`. */
export const zhCN = {
  app: {
    actions: {
      activate: "启用",
      deactivate: "停用",
    },
    create: {
      submit: "创建应用",
      title: "新建应用",
    },
    delete: {
      description: "“{{name}}”将被永久删除。仍分配给该应用的账户将无法再通过它登录。",
      title: "删除应用？",
    },
    description: "NovaCore 中央管理控制台",
    detail: {
      notFound: "未找到应用。",
      tabOverview: "概览",
      tabTranslations: "翻译",
    },
    edit: {
      submit: "保存更改",
    },
    form: {
      code: "代码",
      codeHint: "小写 snake_case，例如“storefront_web”。创建后无法更改。",
      name: "名称",
    },
    list: {
      description: "管理账户可登录的客户端应用。",
      empty: "未找到应用。",
      loadError: "无法加载应用列表。",
      newApp: "新建应用",
      searchPlaceholder: "按名称或代码搜索",
      title: "应用",
    },
    name: "Nova Console",
    overview: {
      createdAt: "创建时间",
      title: "标识信息",
      updatedAt: "更新时间",
    },
    status: {
      active: "已启用",
      inactive: "未启用",
    },
    table: {
      code: "代码",
      name: "名称",
      status: "状态",
    },
    translations: {
      description: "描述",
      displayName: "显示名称",
      editTitle: "编辑翻译 — {{language}}",
      language: "语言",
      panelDescription: "此应用按语言显示的本地化名称。",
      title: "翻译",
    },
  },
  auth: {
    accessDenied: {
      description: "您没有查看此页面的权限。",
      title: "拒绝访问",
    },
    login: {
      email: "邮箱",
      password: "密码",
      passwordChanged: "您的密码已更改，请重新登录。",
      submit: "登录",
    },
  },
  common: {
    actions: {
      copied: "已复制",
      copy: "复制",
      dismiss: "忽略",
      done: "完成",
    },
    columns: "列",
    filters: {
      advanced: "筛选",
    },
    sort: {
      advanced: "排序",
    },
  },
  dashboard: {
    recentTenants: {
      loadError: "无法加载租户列表。",
      title: "最近的租户",
      viewAll: "查看全部",
    },
    stats: {
      activeTenants: "启用的租户",
      inactiveTenants: "未启用的租户",
      totalTenants: "租户总数",
    },
    summary: "通过左侧导航管理租户、租户权限范围和订阅。",
  },
  deadLetter: {
    actions: {
      retry: "重试",
      retryAll: "重试全部匹配项",
      retrySelected: "重试所选 {{count}} 项",
    },
    detail: {
      exception: "错误",
      headers: "消息头",
      loadError: "无法加载此消息。",
      operator: "操作人",
      payload: "负载",
      result: "结果",
      retryHistory: "重试历史",
      retryNumber: "#",
      startedAt: "开始时间",
      title: "死信消息",
    },
    fields: {
      consumer: "消费者",
      created: "创建时间",
      retryCount: "重试次数",
      topic: "主题",
    },
    list: {
      description: "查看并重新入队所有后端服务中处理失败的消息。",
      empty: "没有死信消息。",
      howToBody:
        "选择一个服务，然后搜索或筛选以缩小失败消息的范围。重试会通过正常流程重新发布消息——其结果（成功或再次失败）只有在重新处理后才能得知，请稍后再次查看列表。",
      howToTitle: "管理死信",
      loadError: "无法加载死信列表。",
      searchPlaceholder: "搜索消费者或主题",
      title: "死信",
    },
    retryAll: {
      description: "重试所有与当前搜索/筛选匹配的死信消息，每次最多 500 条。此操作无法撤销。",
      title: "重试所有匹配的消息？",
    },
    summary: {
      skipped: "跳过 {{count}} 条：{{reasons}}",
      text: "已重试 {{total}} 条：{{succeeded}} 条成功，{{failed}} 条失败。",
    },
    table: {
      consumer: "消费者",
      createdAt: "创建时间",
      lastError: "最近错误",
      lastRetryAt: "最近重试",
      retryCount: "重试",
      topic: "主题",
    },
  },
  errors: {
    generic: "出现问题，请重试。",
  },
  nav: {
    groups: {
      console: "控制台",
      subscriptions: "订阅",
      system: "系统",
      tenants: "租户",
    },
    help: "帮助",
    items: {
      allTenants: "全部租户",
      applications: "应用",
      consoleLanguage: "控制台语言",
      dashboard: "仪表盘",
      deadLetters: "死信",
      newTenant: "新建租户",
      packages: "套餐",
    },
    search: "搜索…",
    settings: "设置",
  },
  notification: {
    loadError: "无法加载通知。",
  },
  profile: {
    account: {
      email: "邮箱",
      name: "姓名",
      roles: "角色",
      title: "账户",
    },
    avatar: {
      changeAction: "更换头像",
      dialogDescription: "选择一张以前的照片，或上传新照片。",
      dialogTitle: "更换头像",
      errors: {
        invalidFile: "请选择一个图片文件。",
      },
      historyEmpty: "暂无历史头像。",
      historyTitle: "历史头像",
      uploadAction: "上传新照片",
    },
    description: "您的账户信息和登录安全设置。",
    password: {
      confirm: "确认新密码",
      current: "当前密码",
      description: "为您的账户设置新密码。",
      errors: {
        confirmRequired: "请确认新密码。",
        currentIncorrect: "当前密码不正确。",
        currentRequired: "请输入当前密码。",
        mismatch: "两次输入的密码不一致。",
        newTooShort: "新密码至少需要 8 个字符。",
        sameAsCurrent: "新密码不能与当前密码相同。",
      },
      hint: "至少 8 个字符，且不能与当前密码相同。",
      maskedValue: "••••••••",
      new: "新密码",
      signOutNotice: "更改密码后，您将在所有设备上退出登录。",
      submit: "更改密码",
      title: "密码",
    },
    permissions: {
      count: "{{count}} 项权限",
      description: "当前账户被分配的角色和权限。",
      grantedDescription: "当前对该账户生效的权限。",
      grantedEmpty: "尚未授予任何权限。",
      grantedTitle: "已授予的权限",
      roleDetailComingSoon: "各角色的权限明细暂未开放。",
      rolesDescription: "分配给您账户的角色。",
      rolesEmpty: "尚未分配任何角色。",
      rolesTitle: "角色",
      rootDescription: "系统最高权限 — 绕过所有其他权限检查。",
      rootTitle: "Root",
      title: "权限",
    },
    title: "个人资料",
  },
  scope: {
    actions: {
      activate: "启用",
      deactivate: "停用",
    },
    activate: {
      description: "“{{name}}”将被启用。",
      title: "启用范围？",
    },
    create: {
      submit: "创建范围",
      title: "新建范围",
    },
    deactivate: {
      description: "“{{name}}”将被停用。",
      title: "停用范围？",
    },
    edit: {
      submit: "保存更改",
      title: "编辑范围",
    },
    form: {
      code: "代码",
      codeHint: "仅限小写字母、数字和连字符。",
      description: "描述",
      name: "名称",
      noParent: "无（根）",
      parent: "上级范围",
    },
    list: {
      description: "此租户的分支机构、代理商、经销商和区域。",
      empty: "未找到范围。",
      loadError: "无法加载范围列表。",
      newScope: "新建范围",
      title: "范围",
    },
    status: {
      active: "已启用",
      inactive: "未启用",
    },
    table: {
      code: "代码",
      name: "名称",
      path: "路径",
      status: "状态",
    },
  },
  settings: {
    appearance: {
      description: "选择内容区域的外观。无论此设置如何，导航栏始终保持 NovaCore 品牌主题。",
      modeDark: "深色",
      modeLabel: "模式",
      modeLight: "浅色",
      title: "主题",
    },
    description: "管理 NovaCore Console 对您的外观和行为。",
    language: {
      description: "浏览并覆盖控制台中使用的翻译内容。",
      goTo: "打开控制台语言",
      title: "控制台语言",
    },
    tabAppearance: "外观",
    tabLanguage: "语言",
    title: "设置",
  },
  subscription: {
    create: {
      submit: "创建套餐",
      title: "新建套餐",
    },
    detail: {
      notFound: "未找到套餐。",
      tabHistory: "历史",
      tabOverview: "概览",
    },
    edit: {
      submit: "保存更改",
    },
    form: {
      description: "描述",
      group: "分组",
      name: "名称",
      noGroup: "无分组",
      status: "状态",
      tags: "标签",
    },
    group: {
      createTitle: "新建分组",
      deleteDescription: "该分组内的套餐将变为未分组。此操作无法撤销。",
      deleteTitle: "删除分组？",
      description: "按业务领域/能力组织套餐。",
      editTitle: "编辑分组",
      empty: "暂无分组。",
      newGroup: "新建分组",
      title: "套餐分组",
    },
    history: {
      changedAt: "时间",
      changedBy: "操作人",
      empty: "暂无历史记录。",
      summary: "变更",
    },
    list: {
      description: "管理 NovaCore 订阅套餐。",
      empty: "未找到套餐。",
      loadError: "无法加载套餐列表。",
      manageGroups: "分组",
      manageTags: "标签",
      newPackage: "新建套餐",
      searchPlaceholder: "按名称搜索",
      title: "套餐",
    },
    overview: {
      createdAt: "创建时间",
      title: "标识信息",
      updatedAt: "更新时间",
    },
    stats: {
      active: "已启用",
      archived: "已归档",
      total: "套餐总数",
    },
    status: {
      active: "已启用",
      archived: "已归档",
    },
    table: {
      group: "分组",
      name: "名称",
      status: "状态",
      tags: "标签",
    },
    tag: {
      createTitle: "新建标签",
      deleteDescription: "带有此标签的套餐将失去该标签。此操作无法撤销。",
      deleteTitle: "删除标签？",
      description: "用于分类、筛选和发现。",
      editTitle: "编辑标签",
      empty: "暂无标签。",
      newTag: "新建标签",
      title: "套餐标签",
    },
  },
  tenant: {
    actions: {
      disable: "停用",
    },
    config: {
      description:
        "按语言划分的原始配置，提供给此租户自己的应用。若某语言没有覆盖配置，则使用默认（回退）配置。",
      fallbackLabel: "默认（回退）",
      fields: {
        addKey: "添加键",
        editAsJson: "以 JSON 编辑",
        empty: "暂无键。",
        invalidJson: "此配置不是有效的 JSON，因此无法以字段形式显示。",
        keyDuplicate: "已存在同名的键。",
        keyRequired: "键名为必填项。",
        newKeyName: "新键",
        newKeyType: "类型",
        nullValue: "null",
        removeKey: "移除键",
        type: {
          boolean: "布尔值",
          null: "空值",
          number: "数字",
          string: "字符串",
        },
      },
      invalidJson: "JSON 无效——请先修正语法再保存。",
      modeFields: "字段",
      modeJson: "JSON",
      title: "配置",
    },
    create: {
      submit: "创建租户",
      title: "新建租户",
    },
    secret: {
      enterNew: "输入新值",
      keepCurrent: "保留当前值",
      newValue: "新值",
      confirmValue: "确认新值",
      mismatch: "两次输入不一致",
    },
    syncEvents: {
      open: "同步事件",
      title: "同步事件",
      neverRun: "从未运行",
      statusSucceeded: "成功",
      statusFailed: "失败",
      runs: "运行次数：{{count}}",
      rerun: "如需重新运行，请使用初始化数据库。种子数据可重复执行。",
      code: {
        "tenant-initialize": "初始化租户数据",
      },
    },
    connections: {
      initialize: "初始化数据库",
      initRequested: "已请求初始化，各服务将在后台执行。",
      statusSucceeded: "已连接",
      statusFailed: "失败",
      statusUnchecked: "未检查",
      check: "检查连接",
      failed: "连接失败：{{error}}",
      hint: "此租户某个服务的 PostgreSQL 连接。已保存的值不会再次显示；如需修改，请输入新值。",
      name: "连接名称",
      ok: "连接正常。",
      saved: "已保存。初始化数据库之前请先检查连接。",
      service: "服务代码",
      title: "数据库连接",
      value: "新的连接字符串",
    },
    delete: {
      description: "“{{name}}”将被从租户列表中永久删除。此操作无法撤销。",
      title: "删除租户？",
    },
    detail: {
      notFound: "未找到租户。",
      tabConfiguration: "配置",
      tabConnections: "连接",
      tabOverview: "概览",
      tabPermissions: "权限范围",
      tabScopes: "范围",
      tabSecurity: "安全",
      tabTranslations: "翻译",
    },
    disable: {
      description:
        "“{{name}}”将立即失去访问权限。只能联系工程团队重新启用——目前尚无自助重新启用功能。",
      title: "停用租户？",
    },
    edit: {
      submit: "保存更改",
    },
    form: {
      code: "代码",
      codeHint: "小写 snake_case，例如“acme_corp”。创建后无法更改。",
      faviconUrl: "网站图标",
      logoUrl: "标志",
      name: "名称",
    },
    list: {
      description: "管理 NovaCore 租户。",
      empty: "未找到租户。",
      fields: {
        code: "代码",
        name: "名称",
        status: "状态",
      },
      howToBody:
        "使用搜索快速匹配名称/代码，或使用筛选和排序设定更精确的条件——包括未显示为表格列的字段。使用“列”隐藏不需要的字段；您的选择会被记住。",
      howToTitle: "管理租户",
      loadError: "无法加载租户列表。",
      newTenant: "新建租户",
      searchPlaceholder: "按名称或代码搜索",
      title: "租户",
    },
    overview: {
      createdAt: "创建时间",
      none: "未设置",
      title: "标识信息",
      updatedAt: "更新时间",
      version: "引导版本",
    },
    status: {
      active: "已启用",
      inactive: "未启用",
    },
    table: {
      code: "代码",
      name: "名称",
      status: "状态",
    },
    translations: {
      description: "提供给此租户自己应用的合并后有效词典，按语言划分。",
      editJson: "以 JSON 编辑",
      editJsonDescription: "批量替换此语言的词典内容。未指定的键将保持不变。",
      editJsonTitle: "以 JSON 编辑词典",
      editTitle: "编辑翻译",
      title: "翻译",
    },
  },
  tenantClient: {
    actions: {
      rotate: "轮换客户端密钥",
    },
    list: {
      description:
        "此租户自己的应用在用户登录前用于标识自身的客户端识别密钥（X-Tenant-Client-Key）。",
      empty: "未找到密钥。",
      title: "客户端密钥",
    },
    reveal: {
      description:
        "此密钥用于在登录前标识租户自己的应用。它不是机密，但请将其视为您的系统所依赖的标识符。",
      title: "客户端密钥",
    },
    rotate: {
      description:
        "此租户所有当前有效的客户端密钥将立即失效，并签发一个新密钥。所有使用旧密钥的内容（租户自己的应用，登录前）必须立即更新为新密钥。",
      revealDescription: "此密钥仅显示一次，之后无法再次获取。",
      revealTitle: "请立即保存此密钥",
      title: "轮换此租户的客户端密钥？",
    },
    status: {
      active: "有效",
      expired: "已过期",
      revoked: "已撤销",
    },
    table: {
      expiresAt: "过期时间",
      key: "密钥",
      name: "名称",
      noExpiry: "永不过期",
      reveal: "显示密钥",
      revokedAt: "撤销时间",
      status: "状态",
    },
  },
  tenantPermission: {
    boundary: {
      description:
        "关闭时，{{name}} 的角色和用户可被授予任意平台权限——下方的范围会被保存，但尚未强制执行。",
      title: "强制执行此边界",
    },
    page: {
      description: "Root 已授予 {{name}} 的权限——其自身的角色和用户只能从这一集合中分配。",
      title: "权限范围",
    },
    summary: {
      description: "此租户当前被允许使用的内容——由 Root 授予。",
      empty: "此租户尚未被授予任何权限。",
      loadError: "无法加载权限范围。",
      manage: "管理权限",
      title: "权限范围",
    },
  },
  translation: {
    actions: {
      reset: "重置",
    },
    description: "浏览并覆盖翻译内容。",
    edit: {
      defaultHint: "默认：“{{value}}”",
      title: "编辑翻译",
    },
    list: {
      empty: "未找到键。",
    },
    searchPlaceholder: "搜索键或值",
    table: {
      key: "键",
      overridden: "已覆盖",
      value: "值",
    },
    title: "本地化",
  },
  userMenu: {
    darkTheme: "切换到深色主题",
    lightTheme: "切换到浅色主题",
    profile: "个人资料",
  },
  validation: {
    invalidUrl: "请输入有效的 URL",
    maxLength: "最多 {{max}} 个字符",
    minLength: "至少 {{min}} 个字符",
    slug: "仅限小写字母、数字和连字符",
    snakeCase: "使用小写 snake_case——以字母开头，例如“{{example}}”",
  },
} satisfies DictionaryShape<typeof en>;
