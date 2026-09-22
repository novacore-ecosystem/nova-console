import { describe, expect, it } from "vitest";

import {
  mapNotificationPush,
  mapNotificationSummary,
} from "@/services/notification/notification.mappers";

describe("notification mappers", () => {
  it("maps ordinal and named enums from the list endpoint", () => {
    const base = {
      id: "1",
      category: "c",
      type: "t",
      title: "T",
      createdAt: "2026-09-22T00:00:00Z",
    };

    expect(mapNotificationSummary({ ...base, priority: 3, status: 2 })).toMatchObject({
      priority: "high",
      status: "read",
    });
    expect(
      mapNotificationSummary({ ...base, priority: "Urgent", status: "Archived" }),
    ).toMatchObject({
      priority: "urgent",
      status: "archived",
    });
  });

  it("falls back to normal/unread for unknown enum values and a missing body", () => {
    const mapped = mapNotificationSummary({
      id: "1",
      category: "c",
      type: "t",
      title: "T",
      priority: 99,
      status: null,
      createdAt: "x",
    });

    expect(mapped).toMatchObject({ priority: "normal", status: "unread", body: "" });
  });

  it("maps a push with an id to the same shape as a list row", () => {
    const mapped = mapNotificationPush({
      id: "n1",
      userId: "u",
      category: "order",
      type: "created",
      title: "New order",
      content: "Order #1",
      priority: 2,
      status: 1,
      createdAt: "2026-09-22T01:00:00Z",
    });

    expect(mapped).toEqual({
      id: "n1",
      category: "order",
      type: "created",
      title: "New order",
      body: "Order #1",
      priority: "normal",
      status: "unread",
      createdAt: "2026-09-22T01:00:00Z",
    });
  });

  it("returns null for an id-less push (no Notification Center row exists for it)", () => {
    expect(mapNotificationPush({ userId: "u", category: "c", type: "t", title: "T" })).toBeNull();
    expect(
      mapNotificationPush({ id: null, userId: "u", category: "c", type: "t", title: "T" }),
    ).toBeNull();
  });
});
