import type { DictionaryShape } from "./shape";
import type { en } from "./en";

/** Vietnamese translation of `en.ts`. */
export const vi = {
  tenantApp: {
    tenant: "Tenant",
    subtitle: "Cấu hình của ứng dụng này cho tenant",
    notFound: "Không tìm thấy ứng dụng của tenant.",
    discardChanges: "Bỏ thay đổi",
    json: {
      object: "Phần gốc phải là một đối tượng.",
      syntax: "JSON không hợp lệ.",
    },
    translations: {
      none: "Chưa có ngôn ngữ nào. Hãy thêm một ngôn ngữ để bắt đầu dịch.",
      add: "Thêm ngôn ngữ",
      pick: "Chọn ngôn ngữ",
      title: "Bản dịch",
    },
    registration: {
      affects: "Ảnh hưởng: việc đăng ký và lần đăng nhập đầu tiên của người dùng mới.",
      title: "Đăng ký",
      phone: "Bắt buộc có số điện thoại",
      displayName: "Bắt buộc có tên hiển thị",
      requireApproval: "Yêu cầu quản trị viên duyệt trước khi đăng nhập",
    },
    scope: {
      reset: "Đặt lại để kế thừa",
      inherited: "Kế thừa từ ứng dụng",
      overridden: "Đã ghi đè tại đây",
    },
    language: {
      pick: "Mặc định của dịch vụ",
      affects: "Ảnh hưởng: ngôn ngữ được trả về khi client không gửi ngôn ngữ hoặc gửi ngôn ngữ không được hỗ trợ.",
      title: "Ngôn ngữ mặc định",
    },
    discard: {
      confirm: "Bỏ thay đổi",
      description: "Bạn có chỉnh sửa chưa lưu. Rời đi sẽ mất toàn bộ.",
      title: "Bỏ các thay đổi chưa lưu?",
    },
    tab: {
      translations: "Bản dịch",
      content: "Giao diện và nội dung",
      operational: "Vận hành",
    },
    loadError: "Không tải được.",
  },
  app: {
    actions: {
      activate: "Kích hoạt",
      deactivate: "Vô hiệu hóa",
    },
    create: {
      submit: "Tạo ứng dụng",
      title: "Ứng dụng mới",
    },
    delete: {
      description:
        '"{{name}}" sẽ bị xóa vĩnh viễn. Mọi tài khoản còn được gán cho ứng dụng này sẽ không thể đăng nhập qua ứng dụng đó nữa.',
      title: "Xóa ứng dụng?",
    },
    description: "Trung tâm quản trị của NovaCore",
    detail: {
      tabConfig: "Cấu hình",
      notFound: "Không tìm thấy ứng dụng.",
      tabOverview: "Tổng quan",
      tabTranslations: "Bản dịch",
    },
    edit: {
      submit: "Lưu thay đổi",
    },
    form: {
      description: "Mô tả",
      code: "Mã",
      codeHint: 'Chữ thường snake_case, ví dụ "storefront_web". Không thể thay đổi sau khi tạo.',
      name: "Tên",
    },
    list: {
      description: "Quản lý các ứng dụng khách mà tài khoản có thể đăng nhập.",
      empty: "Không tìm thấy ứng dụng nào.",
      loadError: "Không thể tải danh sách ứng dụng.",
      newApp: "Ứng dụng mới",
      searchPlaceholder: "Tìm theo tên hoặc mã",
      title: "Ứng dụng",
    },
    name: "Nova Console",
    overview: {
      revision: "Phiên bản chỉnh sửa",
      none: "Chưa đặt",
      createdAt: "Ngày tạo",
      title: "Thông tin nhận dạng",
      updatedAt: "Cập nhật",
    },
    status: {
      active: "Đang hoạt động",
      inactive: "Không hoạt động",
    },
    table: {
      code: "Mã",
      name: "Tên",
      status: "Trạng thái",
    },
    translations: {
      description: "Mô tả",
      displayName: "Tên hiển thị",
      editTitle: "Chỉnh sửa bản dịch — {{language}}",
      language: "Ngôn ngữ",
      panelDescription: "Tên hiển thị được bản địa hóa của ứng dụng này theo từng ngôn ngữ.",
      title: "Bản dịch",
    },
  },
  auth: {
    accessDenied: {
      description: "Bạn không có quyền xem trang này.",
      title: "Truy cập bị từ chối",
    },
    login: {
      username: "Tên đăng nhập",
      email: "Email",
      password: "Mật khẩu",
      passwordChanged: "Mật khẩu của bạn đã được thay đổi. Vui lòng đăng nhập lại.",
      submit: "Đăng nhập",
    },
  },
  common: {
    actions: {
      copied: "Đã sao chép",
      copy: "Sao chép",
      dismiss: "Bỏ qua",
      done: "Xong",
    },
    columns: "Cột",
    filters: {
      advanced: "Bộ lọc",
    },
    sort: {
      advanced: "Sắp xếp",
    },
  },
  dashboard: {
    users: {
      scope: "Chỉ đếm người dùng của tenant hiện tại.",
      blocked: "Bị tạm ngưng hoặc khóa",
      active: "Đang hoạt động",
      total: "Người dùng",
      loadError: "Không tải được người dùng.",
      refresh: "Làm mới",
      title: "Người dùng",
    },
    usage: {
      apps: "{{count}} ứng dụng",
      empty: "Chưa có tenant nào.",
      loadError: "Không tải được mức sử dụng.",
      title: "Mức sử dụng của tenant",
    },
    capacity: {
      overCommitted: "Dung lượng đã cấp vượt quá dung lượng nền tảng. Hãy ngừng cấp hạn mức cho đến khi tăng dung lượng.",
      noCapacity: "Chưa cấu hình dung lượng nền tảng",
      ofCapacity: "Dung lượng {{capacity}}, {{reserved}} đang giữ chỗ cho tệp tải lên",
      activeApps: "Ứng dụng tenant đang hoạt động",
      used: "Đã dùng",
      allocated: "Đã cấp cho tenant",
      loadError: "Không tải được dung lượng.",
      title: "Dung lượng nền tảng",
    },
    recentTenants: {
      loadError: "Không thể tải danh sách tenant.",
      title: "Tenant gần đây",
      viewAll: "Xem tất cả",
    },
    stats: {
      activeTenants: "Tenant đang hoạt động",
      inactiveTenants: "Tenant không hoạt động",
      totalTenants: "Tổng số tenant",
    },
    summary:
      "Quản lý tenant, phạm vi quyền của tenant và gói đăng ký từ thanh điều hướng bên trái.",
  },
  deadLetter: {
    actions: {
      retry: "Thử lại",
      retryAll: "Thử lại tất cả kết quả khớp",
      retrySelected: "Thử lại {{count}} mục đã chọn",
    },
    detail: {
      exception: "Lỗi",
      headers: "Header",
      loadError: "Không thể tải thông điệp này.",
      operator: "Người thực hiện",
      payload: "Nội dung (payload)",
      result: "Kết quả",
      retryHistory: "Lịch sử thử lại",
      retryNumber: "#",
      startedAt: "Bắt đầu",
      title: "Thông điệp dead-letter",
    },
    fields: {
      consumer: "Consumer",
      created: "Ngày tạo",
      retryCount: "Số lần thử lại",
      topic: "Topic",
    },
    list: {
      description:
        "Kiểm tra và đưa lại vào hàng đợi các thông điệp xử lý thất bại trên mọi dịch vụ backend.",
      empty: "Không có thông điệp dead-letter nào.",
      howToBody:
        "Chọn một dịch vụ, sau đó tìm kiếm hoặc lọc để thu hẹp các thông điệp lỗi. Thử lại sẽ phát hành lại thông điệp qua luồng xử lý thông thường — kết quả (thành công hoặc lỗi lại) chỉ biết sau khi xử lý xong, nên hãy kiểm tra lại danh sách sau đó.",
      howToTitle: "Quản lý dead letter",
      loadError: "Không thể tải danh sách dead letter.",
      searchPlaceholder: "Tìm consumer hoặc topic",
      title: "Dead Letter",
    },
    retryAll: {
      description:
        "Thử lại mọi thông điệp dead-letter khớp với tìm kiếm/bộ lọc hiện tại, tối đa 500 mỗi lần. Không thể hoàn tác.",
      title: "Thử lại tất cả thông điệp khớp?",
    },
    summary: {
      skipped: "Bỏ qua {{count}}: {{reasons}}",
      text: "Đã thử lại {{total}}: {{succeeded}} thành công, {{failed}} thất bại.",
    },
    table: {
      consumer: "Consumer",
      createdAt: "Ngày tạo",
      lastError: "Lỗi gần nhất",
      lastRetryAt: "Lần thử lại gần nhất",
      retryCount: "Thử lại",
      topic: "Topic",
    },
  },
  errors: {
    generic: "Đã xảy ra lỗi. Vui lòng thử lại.",
  },
  nav: {
    groups: {
      console: "Console",
      subscriptions: "Đăng ký",
      system: "Hệ thống",
      tenants: "Tenant",
    },
    help: "Trợ giúp",
    items: {
      allTenants: "Tất cả tenant",
      applications: "Ứng dụng",
      consoleLanguage: "Ngôn ngữ Console",
      dashboard: "Bảng điều khiển",
      deadLetters: "Dead Letter",
      newTenant: "Tenant mới",
      packages: "Gói",
    },
    search: "Tìm kiếm…",
    settings: "Cài đặt",
  },
  notification: {
    loadError: "Không thể tải thông báo.",
  },
  profile: {
    account: {
      email: "Email",
      name: "Tên",
      roles: "Vai trò",
      title: "Tài khoản",
    },
    avatar: {
      changeAction: "Đổi ảnh đại diện",
      dialogDescription: "Chọn một ảnh trước đó hoặc tải lên ảnh mới.",
      dialogTitle: "Đổi ảnh đại diện",
      errors: {
        invalidFile: "Vui lòng chọn một tệp hình ảnh.",
      },
      historyEmpty: "Chưa có ảnh nào trước đó.",
      historyTitle: "Ảnh trước đây",
      uploadAction: "Tải lên ảnh mới",
    },
    description: "Thông tin tài khoản và bảo mật đăng nhập của bạn.",
    password: {
      confirm: "Xác nhận mật khẩu mới",
      current: "Mật khẩu hiện tại",
      description: "Chọn mật khẩu mới cho tài khoản của bạn.",
      errors: {
        confirmRequired: "Xác nhận mật khẩu mới của bạn.",
        currentIncorrect: "Mật khẩu hiện tại không đúng.",
        currentRequired: "Nhập mật khẩu hiện tại của bạn.",
        mismatch: "Mật khẩu không khớp.",
        newTooShort: "Mật khẩu mới phải có ít nhất 8 ký tự.",
        sameAsCurrent: "Mật khẩu mới phải khác mật khẩu hiện tại.",
      },
      hint: "Ít nhất 8 ký tự và khác mật khẩu hiện tại.",
      maskedValue: "••••••••",
      new: "Mật khẩu mới",
      signOutNotice: "Bạn sẽ bị đăng xuất khỏi mọi thiết bị sau khi đổi mật khẩu.",
      submit: "Đổi mật khẩu",
      title: "Mật khẩu",
    },
    permissions: {
      count: "{{count}} quyền",
      description: "Vai trò và quyền hiện đang được gán cho tài khoản này.",
      grantedDescription: "Các quyền đang có hiệu lực với tài khoản này.",
      grantedEmpty: "Chưa có quyền nào được cấp.",
      grantedTitle: "Quyền đã được cấp",
      roleDetailComingSoon: "Chi tiết quyền theo từng vai trò chưa khả dụng.",
      rolesDescription: "Các vai trò được gán cho tài khoản của bạn.",
      rolesEmpty: "Chưa có vai trò nào được gán.",
      rolesTitle: "Vai trò",
      rootDescription: "Toàn quyền hệ thống — bỏ qua mọi kiểm tra quyền khác.",
      rootTitle: "Root",
      title: "Quyền",
    },
    title: "Hồ sơ",
  },
  scope: {
    actions: {
      activate: "Kích hoạt",
      deactivate: "Vô hiệu hóa",
    },
    activate: {
      description: '"{{name}}" sẽ được kích hoạt.',
      title: "Kích hoạt phạm vi?",
    },
    create: {
      submit: "Tạo phạm vi",
      title: "Phạm vi mới",
    },
    deactivate: {
      description: '"{{name}}" sẽ bị vô hiệu hóa.',
      title: "Vô hiệu hóa phạm vi?",
    },
    edit: {
      submit: "Lưu thay đổi",
      title: "Chỉnh sửa phạm vi",
    },
    form: {
      code: "Mã",
      codeHint: "Chỉ gồm chữ thường, số và dấu gạch ngang.",
      description: "Mô tả",
      name: "Tên",
      noParent: "Không có (gốc)",
      parent: "Phạm vi cha",
    },
    list: {
      description: "Chi nhánh, đại lý, nhà phân phối và khu vực của tenant này.",
      empty: "Không tìm thấy phạm vi nào.",
      loadError: "Không thể tải danh sách phạm vi.",
      newScope: "Phạm vi mới",
      title: "Phạm vi",
    },
    status: {
      active: "Đang hoạt động",
      inactive: "Không hoạt động",
    },
    table: {
      code: "Mã",
      name: "Tên",
      path: "Đường dẫn",
      status: "Trạng thái",
    },
  },
  settings: {
    appearance: {
      description:
        "Chọn giao diện của vùng nội dung. Thanh điều hướng luôn giữ chủ đề thương hiệu NovaCore bất kể thiết lập này.",
      modeDark: "Tối",
      modeLabel: "Chế độ",
      modeLight: "Sáng",
      title: "Chủ đề",
    },
    description: "Tùy chỉnh giao diện và cách NovaCore Console hoạt động với bạn.",
    language: {
      description: "Xem và ghi đè các giá trị dịch được dùng trong toàn bộ console.",
      goTo: "Mở Ngôn ngữ của Console",
      title: "Ngôn ngữ của Console",
    },
    tabAppearance: "Giao diện",
    tabLanguage: "Ngôn ngữ",
    title: "Cài đặt",
  },
  subscription: {
    create: {
      submit: "Tạo gói",
      title: "Gói mới",
    },
    detail: {
      notFound: "Không tìm thấy gói.",
      tabHistory: "Lịch sử",
      tabOverview: "Tổng quan",
    },
    edit: {
      submit: "Lưu thay đổi",
    },
    form: {
      description: "Mô tả",
      group: "Nhóm",
      name: "Tên",
      noGroup: "Không có nhóm",
      status: "Trạng thái",
      tags: "Thẻ",
    },
    group: {
      createTitle: "Nhóm mới",
      deleteDescription: "Các gói trong nhóm này sẽ không còn thuộc nhóm nào. Không thể hoàn tác.",
      deleteTitle: "Xóa nhóm?",
      description: "Sắp xếp các gói theo lĩnh vực/năng lực nghiệp vụ.",
      editTitle: "Chỉnh sửa nhóm",
      empty: "Chưa có nhóm nào.",
      newGroup: "Nhóm mới",
      title: "Nhóm gói",
    },
    history: {
      changedAt: "Thời điểm",
      changedBy: "Người thực hiện",
      empty: "Chưa có lịch sử.",
      summary: "Thay đổi",
    },
    list: {
      description: "Quản lý các gói đăng ký của NovaCore.",
      empty: "Không tìm thấy gói nào.",
      loadError: "Không thể tải danh sách gói.",
      manageGroups: "Nhóm",
      manageTags: "Thẻ",
      newPackage: "Gói mới",
      searchPlaceholder: "Tìm theo tên",
      title: "Gói",
    },
    overview: {
      createdAt: "Ngày tạo",
      title: "Thông tin nhận dạng",
      updatedAt: "Cập nhật",
    },
    stats: {
      active: "Đang hoạt động",
      archived: "Đã lưu trữ",
      total: "Tổng số gói",
    },
    status: {
      active: "Đang hoạt động",
      archived: "Đã lưu trữ",
    },
    table: {
      group: "Nhóm",
      name: "Tên",
      status: "Trạng thái",
      tags: "Thẻ",
    },
    tag: {
      createTitle: "Thẻ mới",
      deleteDescription: "Các gói được gắn thẻ này sẽ mất thẻ. Không thể hoàn tác.",
      deleteTitle: "Xóa thẻ?",
      description: "Dùng để phân loại, lọc và khám phá.",
      editTitle: "Chỉnh sửa thẻ",
      empty: "Chưa có thẻ nào.",
      newTag: "Thẻ mới",
      title: "Thẻ gói",
    },
  },
  tenant: {
    suspend: {
      description: "\"{{name}}\" bị chặn cho đến khi bạn kích hoạt lại.",
      title: "Tạm ngưng tenant?",
    },
    storage: {
      reset: "Dùng mặc định của nền tảng",
      invalid: "Tệp lớn nhất phải nằm trong hạn mức.",
      maxFile: "Tệp lớn nhất (MB)",
      quota: "Hạn mức (MB)",
      isDefault: "Mặc định của nền tảng",
      used: "Đã dùng {{used}} MB",
      loadError: "Không tải được thông tin lưu trữ.",
      title: "Lưu trữ",
    },
    apps: {
      activate: "Kích hoạt",
      suspend: "Tạm ngưng",
      empty: "Tenant này chưa có ứng dụng nào.",
      loadError: "Không tải được ứng dụng.",
      title: "Ứng dụng",
    },
    actions: {
      suspend: "Tạm ngưng",
      activate: "Kích hoạt",
      disable: "Vô hiệu hóa",
    },
    config: {
      description:
        "Cấu hình thô theo từng ngôn ngữ, được cung cấp cho ứng dụng của tenant này. Cấu hình mặc định (dự phòng) được áp dụng ở những ngôn ngữ không có ghi đè.",
      fallbackLabel: "Mặc định (dự phòng)",
      fields: {
        addKey: "Thêm khóa",
        editAsJson: "Chỉnh sửa dạng JSON",
        empty: "Chưa có khóa nào.",
        invalidJson: "Cấu hình này không phải JSON hợp lệ nên không thể hiển thị dạng trường.",
        keyDuplicate: "Đã có khóa trùng tên.",
        keyRequired: "Cần nhập tên khóa.",
        newKeyName: "Khóa mới",
        newKeyType: "Kiểu",
        nullValue: "null",
        removeKey: "Xóa khóa",
        type: {
          boolean: "Đúng/Sai",
          null: "Null",
          number: "Số",
          string: "Chuỗi",
        },
      },
      invalidJson: "JSON không hợp lệ — hãy sửa cú pháp trước khi lưu.",
      modeFields: "Trường",
      modeJson: "JSON",
      title: "Cấu hình",
    },
    create: {
      submit: "Tạo tenant",
      title: "Tenant mới",
    },
    secret: {
      enterNew: "Nhập giá trị mới",
      keepCurrent: "Giữ giá trị hiện tại",
      newValue: "Giá trị mới",
      confirmValue: "Xác nhận giá trị mới",
      mismatch: "Hai giá trị không khớp",
    },
    syncEvents: {
      open: "Sự kiện đồng bộ",
      title: "Sự kiện đồng bộ",
      neverRun: "Chưa chạy",
      statusSucceeded: "Thành công",
      statusFailed: "Thất bại",
      runs: "Số lần chạy: {{count}}",
      rerun: "Để chạy lại, dùng Khởi tạo CSDL. Việc nạp dữ liệu an toàn khi lặp lại.",
      code: {
        "tenant-initialize": "Khởi tạo dữ liệu tenant",
      },
    },
    connections: {
      initialize: "Khởi tạo CSDL",
      initRequested: "Đã yêu cầu khởi tạo. Các dịch vụ sẽ xử lý ở nền.",
      statusSucceeded: "Đã kết nối",
      statusFailed: "Thất bại",
      statusUnchecked: "Chưa kiểm tra",
      check: "Kiểm tra kết nối",
      failed: "Kết nối thất bại: {{error}}",
      hint: "Kết nối PostgreSQL của một dịch vụ cho tenant này. Giá trị đã lưu không bao giờ hiển thị lại; muốn đổi hãy nhập giá trị mới.",
      name: "Tên kết nối",
      ok: "Kết nối hoạt động.",
      saved: "Đã lưu. Hãy kiểm tra kết nối trước khi khởi tạo cơ sở dữ liệu.",
      service: "Mã dịch vụ",
      title: "Kết nối cơ sở dữ liệu",
      value: "Chuỗi kết nối mới",
    },
    delete: {
      description: '"{{name}}" sẽ bị xóa vĩnh viễn khỏi danh sách tenant. Không thể hoàn tác.',
      title: "Xóa tenant?",
    },
    detail: {
      tabStorage: "Lưu trữ",
      tabApps: "Ứng dụng",
      notFound: "Không tìm thấy tenant.",
      tabConfiguration: "Cấu hình",
      tabConnections: "Kết nối",
      tabOverview: "Tổng quan",
      tabPermissions: "Phạm vi quyền",
      tabScopes: "Phạm vi",
      tabSecurity: "Bảo mật",
      tabTranslations: "Bản dịch",
    },
    disable: {
      description:
        '"{{name}}" sẽ mất quyền truy cập ngay lập tức. Chỉ có thể bật lại bằng cách liên hệ đội kỹ thuật — hiện chưa có chức năng tự bật lại.',
      title: "Vô hiệu hóa tenant?",
    },
    edit: {
      submit: "Lưu thay đổi",
    },
    form: {
      code: "Mã",
      codeHint: 'Chữ thường snake_case, ví dụ "acme_corp". Không thể thay đổi sau khi tạo.',
      faviconUrl: "Favicon",
      logoUrl: "Logo",
      name: "Tên",
    },
    list: {
      description: "Quản lý các tenant của NovaCore.",
      empty: "Không tìm thấy tenant nào.",
      fields: {
        code: "Mã",
        name: "Tên",
        status: "Trạng thái",
      },
      howToBody:
        "Dùng ô tìm kiếm để khớp nhanh theo tên/mã, hoặc dùng Lọc và Sắp xếp cho tiêu chí chính xác hơn — kể cả các trường không hiển thị thành cột. Dùng Cột để ẩn các trường không cần; lựa chọn của bạn sẽ được ghi nhớ.",
      howToTitle: "Quản lý tenant",
      loadError: "Không thể tải danh sách tenant.",
      newTenant: "Tenant mới",
      searchPlaceholder: "Tìm theo tên hoặc mã",
      title: "Tenant",
    },
    overview: {
      createdAt: "Ngày tạo",
      none: "Chưa đặt",
      title: "Thông tin nhận dạng",
      updatedAt: "Cập nhật",
      version: "Phiên bản bootstrap",
    },
    status: {
      disabled: "Đã tắt",
      suspended: "Tạm ngưng",
      active: "Đang hoạt động",
      inactive: "Không hoạt động",
    },
    table: {
      code: "Mã",
      name: "Tên",
      status: "Trạng thái",
    },
    translations: {
      description:
        "Từ điển hiệu lực (đã gộp) được cung cấp cho ứng dụng của tenant này, theo từng ngôn ngữ.",
      editJson: "Chỉnh sửa dạng JSON",
      editJsonDescription:
        "Thay thế hàng loạt nội dung từ điển của ngôn ngữ này. Các khóa không nêu sẽ được giữ nguyên.",
      editJsonTitle: "Chỉnh sửa từ điển dạng JSON",
      editTitle: "Chỉnh sửa bản dịch",
      title: "Bản dịch",
    },
  },
  tenantClient: {
    actions: {
      rotate: "Xoay vòng khóa client",
    },
    list: {
      description:
        "Khóa nhận dạng client trước đăng nhập (X-Tenant-Client-Key) mà ứng dụng của tenant này dùng để tự xác định trước khi người dùng đăng nhập.",
      empty: "Không tìm thấy khóa nào.",
      title: "Khóa client",
    },
    reveal: {
      description:
        "Khóa này xác định ứng dụng của tenant trước khi đăng nhập. Nó không phải bí mật, nhưng hãy coi đây là định danh mà hệ thống của bạn phụ thuộc vào.",
      title: "Khóa client",
    },
    rotate: {
      description:
        "Mọi khóa client đang hoạt động của tenant này sẽ ngừng hoạt động ngay lập tức và một khóa mới được cấp. Mọi thứ đang dùng khóa cũ (ứng dụng của tenant, trước đăng nhập) phải được cập nhật khóa mới ngay.",
      revealDescription: "Khóa này chỉ hiển thị một lần và không thể lấy lại.",
      revealTitle: "Hãy lưu khóa này ngay",
      title: "Xoay vòng khóa client của tenant này?",
    },
    status: {
      active: "Đang hoạt động",
      expired: "Đã hết hạn",
      revoked: "Đã thu hồi",
    },
    table: {
      expiresAt: "Hết hạn",
      key: "Khóa",
      name: "Tên",
      noExpiry: "Không bao giờ",
      reveal: "Hiện khóa",
      revokedAt: "Thu hồi",
      status: "Trạng thái",
    },
  },
  tenantPermission: {
    boundary: {
      description:
        "Khi tắt, vai trò và người dùng của {{name}} có thể được cấp bất kỳ quyền nào của nền tảng — phạm vi bên dưới được lưu nhưng chưa được áp dụng.",
      title: "Áp dụng ranh giới này",
    },
    page: {
      description:
        "Các quyền Root đã cấp cho {{name}} — vai trò và người dùng của tenant chỉ có thể được gán từ tập này.",
      title: "Phạm vi quyền",
    },
    summary: {
      description: "Những gì tenant này hiện được phép sử dụng — do Root cấp.",
      empty: "Tenant này chưa được cấp quyền nào.",
      loadError: "Không thể tải phạm vi quyền.",
      manage: "Quản lý quyền",
      title: "Phạm vi quyền",
    },
  },
  translation: {
    actions: {
      reset: "Đặt lại",
    },
    description: "Xem và ghi đè các giá trị dịch.",
    edit: {
      defaultHint: 'Mặc định: "{{value}}"',
      title: "Chỉnh sửa bản dịch",
    },
    list: {
      empty: "Không tìm thấy khóa nào.",
    },
    searchPlaceholder: "Tìm khóa hoặc giá trị",
    table: {
      key: "Khóa",
      overridden: "Đã ghi đè",
      value: "Giá trị",
    },
    title: "Bản địa hóa",
  },
  userMenu: {
    darkTheme: "Chuyển sang giao diện tối",
    lightTheme: "Chuyển sang giao diện sáng",
    profile: "Hồ sơ",
  },
  validation: {
    invalidUrl: "Nhập URL hợp lệ",
    maxLength: "Tối đa {{max}} ký tự",
    minLength: "Tối thiểu {{min}} ký tự",
    slug: "Chỉ dùng chữ thường, số và dấu gạch ngang",
    snakeCase: 'Dùng chữ thường snake_case — bắt đầu bằng chữ cái, ví dụ "{{example}}"',
  },
} satisfies DictionaryShape<typeof en>;
