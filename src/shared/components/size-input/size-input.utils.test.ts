import { describe, expect, it } from "vitest";

import { toBytes, toDraft } from "./size-input.utils";

describe("size input", () => {
  it("turns a typed amount into bytes", () => {
    expect(toBytes("5", "GB")).toBe(5 * 1024 ** 3);
    expect(toBytes("1.5", "MB")).toBe(1_572_864);
  });

  it("has no size for an empty or negative amount", () => {
    expect(toBytes("", "GB")).toBeNull();
    expect(toBytes("-1", "GB")).toBeNull();
  });

  it("picks the unit a person would use", () => {
    expect(toDraft(5 * 1024 ** 3)).toMatchObject({ text: "5", unit: "GB" });
    expect(toDraft(10 * 1024 ** 2)).toMatchObject({ text: "10", unit: "MB" });
    expect(toDraft(1536 * 1024 ** 2)).toMatchObject({ text: "1.5", unit: "GB" });
  });
});
