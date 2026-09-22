import { describe, expect, it } from "vitest";

import { changePasswordSchema } from "@/features/profile/profile.schema";

const parse = (values: { currentPassword: string; newPassword: string; confirmPassword: string }) =>
  changePasswordSchema.safeParse(values);

const messageAt = (result: ReturnType<typeof parse>, path: string) =>
  result.success ? undefined : result.error.issues.find((issue) => issue.path[0] === path)?.message;

describe("changePasswordSchema", () => {
  it("accepts a valid change", () => {
    expect(
      parse({
        currentPassword: "old-pass",
        newPassword: "new-password",
        confirmPassword: "new-password",
      }).success,
    ).toBe(true);
  });

  it("requires the current password and a confirmation", () => {
    const result = parse({ currentPassword: "", newPassword: "new-password", confirmPassword: "" });

    expect(messageAt(result, "currentPassword")).toBe("profile.password.errors.currentRequired");
    expect(messageAt(result, "confirmPassword")).toBe("profile.password.errors.confirmRequired");
  });

  it("enforces the backend's 8 character minimum", () => {
    const result = parse({
      currentPassword: "old-pass",
      newPassword: "short",
      confirmPassword: "short",
    });

    expect(messageAt(result, "newPassword")).toBe("profile.password.errors.newTooShort");
  });

  it("reports a confirmation mismatch on the confirmation field", () => {
    const result = parse({
      currentPassword: "old-pass",
      newPassword: "new-password",
      confirmPassword: "different1",
    });

    expect(messageAt(result, "confirmPassword")).toBe("profile.password.errors.mismatch");
  });

  it("rejects reusing the current password", () => {
    const result = parse({
      currentPassword: "same-password",
      newPassword: "same-password",
      confirmPassword: "same-password",
    });

    expect(messageAt(result, "newPassword")).toBe("profile.password.errors.sameAsCurrent");
  });
});
