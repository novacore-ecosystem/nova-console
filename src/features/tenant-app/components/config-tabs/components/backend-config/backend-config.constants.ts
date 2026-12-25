export type BackendSection = "registration" | "language" | "timezone" | "dateFormat" | "currency";

/** Settings the services read, grouped in the sidebar; `isMock` marks the ones without a backend yet */
export const BACKEND_SECTIONS: Array<{ key: BackendSection; isMock: boolean }> = [
  { key: "registration", isMock: false },
  { key: "language", isMock: false },
  { key: "timezone", isMock: true },
  { key: "dateFormat", isMock: true },
  { key: "currency", isMock: true },
];

export const TIMEZONE_OPTIONS = [
  { value: "Asia/Ho_Chi_Minh", label: "(UTC+07:00) Ho Chi Minh" },
  { value: "Asia/Bangkok", label: "(UTC+07:00) Bangkok" },
  { value: "Asia/Singapore", label: "(UTC+08:00) Singapore" },
  { value: "Asia/Tokyo", label: "(UTC+09:00) Tokyo" },
  { value: "Europe/London", label: "(UTC+00:00) London" },
  { value: "America/New_York", label: "(UTC-05:00) New York" },
];

export const DATE_FORMAT_OPTIONS = [
  { value: "dd/MM/yyyy HH:mm", label: "31/12/2026 23:59" },
  { value: "yyyy-MM-dd HH:mm", label: "2026-12-31 23:59" },
  { value: "MM/dd/yyyy hh:mm a", label: "12/31/2026 11:59 PM" },
];

export const CURRENCY_OPTIONS = [
  { value: "VND", label: "VND (₫)" },
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "JPY", label: "JPY (¥)" },
];
