import { describe, expect, it, vi } from "vitest";

import { singleFlight } from "@/shared/lib/async/single-flight";

describe("singleFlight", () => {
  it("drops calls while one is pending and allows the next after it settles", async () => {
    let finish: () => void = () => undefined;
    const action = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
    const guarded = singleFlight(action);

    expect(guarded()).toBe(true);
    expect(guarded()).toBe(false);
    expect(action).toHaveBeenCalledTimes(1);

    finish();
    await Promise.resolve();
    await Promise.resolve();

    expect(guarded()).toBe(true);
    expect(action).toHaveBeenCalledTimes(2);
  });

  it("releases the guard when the action rejects", async () => {
    const action = vi.fn().mockRejectedValueOnce(new Error("boom")).mockResolvedValue(undefined);
    const guarded = singleFlight(action);

    guarded();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(guarded()).toBe(true);
  });
});
