import { describe, expect, it } from "vitest";

import {
  flattenNotifications,
  isUnreadInCache,
  markNotificationRead,
  prependNotification,
  type NotificationPages,
} from "@/features/notification/notification.cache";
import type { NotificationDto } from "@/services/notification";

const make = (id: string, status: NotificationDto["status"] = "unread"): NotificationDto => ({
  id,
  category: "c",
  type: "t",
  title: id,
  body: "",
  priority: "normal",
  status,
  createdAt: "2026-09-22T00:00:00Z",
});

const pages = (...groups: NotificationDto[][]): NotificationPages => ({
  pageParams: groups.map((_, index) => (index === 0 ? null : `cursor-${index}`)),
  pages: groups.map((items, index) => ({
    items,
    nextCursor: `cursor-${index + 1}`,
    hasMore: index < groups.length,
  })),
});

describe("notification cache", () => {
  it("prepends a pushed notification to the first page and leaves cursors alone", () => {
    const data = pages([make("b")], [make("a")]);
    const next = prependNotification(data, make("c"));

    expect(next.pages[0]?.items.map((item) => item.id)).toEqual(["c", "b"]);
    expect(next.pages[1]).toBe(data.pages[1]);
    expect(next.pages.map((page) => page.nextCursor)).toEqual(
      data.pages.map((page) => page.nextCursor),
    );
    expect(next.pageParams).toEqual(data.pageParams);
  });

  it("does not add a notification that is already loaded on any page", () => {
    const data = pages([make("b")], [make("a")]);

    expect(prependNotification(data, make("a"))).toBe(data);
    expect(prependNotification(data, make("b"))).toBe(data);
  });

  it("flattens pages newest-first without duplicates", () => {
    const data = pages([make("c"), make("b")], [make("b"), make("a")]);

    expect(flattenNotifications(data).map((item) => item.id)).toEqual(["c", "b", "a"]);
    expect(flattenNotifications(undefined)).toEqual([]);
  });

  it("marks only the matching unread notification as read", () => {
    const data = pages([make("b"), make("a", "read")]);
    const next = markNotificationRead(data, "b");

    expect(next.pages[0]?.items.map((item) => item.status)).toEqual(["read", "read"]);
    expect(isUnreadInCache(data, "b")).toBe(true);
    expect(isUnreadInCache(next, "b")).toBe(false);
  });
});
