import { describe, expect, it } from "vitest";

import { buildMergePatch } from "@/shared/lib/json/merge-patch";

describe("buildMergePatch", () => {
  it("returns null when nothing changed", () => {
    expect(buildMergePatch({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })).toBeNull();
  });

  it("sends only the changed keys, at any depth", () => {
    expect(buildMergePatch({ a: 1, b: { c: 2, d: 3 } }, { a: 1, b: { c: 2, d: 4 } })).toEqual({ b: { d: 4 } });
  });

  it("turns a removed key into null", () => {
    expect(buildMergePatch({ a: 1, b: 2 }, { a: 1 })).toEqual({ b: null });
  });

  it("replaces arrays as a whole", () => {
    expect(buildMergePatch({ a: [1, 2] }, { a: [1, 2, 3] })).toEqual({ a: [1, 2, 3] });
  });

  it("adds new keys", () => {
    expect(buildMergePatch({}, { a: { b: 1 } })).toEqual({ a: { b: 1 } });
  });
});
