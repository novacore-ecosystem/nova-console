import { describe, expect, it } from "vitest";

import { parseStoredLocale } from "@/shared/stores/locale.store";

describe("parseStoredLocale", () => {
  it("accepts supported locales", () => {
    expect(parseStoredLocale("vi")).toBe("vi");
    expect(parseStoredLocale("zh-CN")).toBe("zh-CN");
    expect(parseStoredLocale("en")).toBe("en");
  });

  it("ignores missing, unsupported and hand-edited values", () => {
    expect(parseStoredLocale(null)).toBeNull();
    expect(parseStoredLocale("")).toBeNull();
    expect(parseStoredLocale("fr")).toBeNull();
    expect(parseStoredLocale("<script>")).toBeNull();
  });
});
