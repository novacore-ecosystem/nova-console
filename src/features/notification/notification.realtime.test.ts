import { QueryClient } from "@tanstack/react-query";
import { beforeEach, describe, expect, it } from "vitest";

import { notificationKeys } from "@/features/notification/api/notification.queries";
import type { NotificationPages } from "@/features/notification/notification.cache";
import { applyNotificationPush } from "@/features/notification/notification.realtime";
import type { RawNotificationPush } from "@/shared/lib/realtime";
import type { NotificationDto } from "@/services/notification";

const USER = "user-1";

const stored = (id: string): NotificationDto => ({
  id,
  category: "c",
  type: "t",
  title: id,
  body: "",
  priority: "normal",
  status: "unread",
  createdAt: "2026-09-22T00:00:00Z",
});

const push = (overrides: Partial<RawNotificationPush> = {}): RawNotificationPush => ({
  id: "new-1",
  userId: USER,
  category: "c",
  type: "t",
  title: "Hello",
  content: "Body",
  status: 1,
  priority: 2,
  createdAt: "2026-09-22T01:00:00Z",
  ...overrides,
});

describe("applyNotificationPush", () => {
  let queryClient: QueryClient;
  const listKey = notificationKeys.list(USER);
  const countKey = notificationKeys.unreadCount(USER);

  const seed = () => {
    queryClient.setQueryData<NotificationPages>(listKey, {
      pageParams: [null],
      pages: [{ items: [stored("old-1")], nextCursor: "cursor-1", hasMore: true }],
    });
    queryClient.setQueryData(countKey, 4);
  };

  beforeEach(() => {
    queryClient = new QueryClient();
  });

  it("prepends a new unread push and bumps the badge once", () => {
    seed();
    applyNotificationPush(queryClient, USER, push());

    const list = queryClient.getQueryData<NotificationPages>(listKey);
    expect(list?.pages[0]?.items.map((item) => item.id)).toEqual(["new-1", "old-1"]);
    expect(list?.pages[0]?.nextCursor).toBe("cursor-1");
    expect(queryClient.getQueryData(countKey)).toBe(5);
  });

  it("ignores a replayed push (same id) — no duplicate row, no double count", () => {
    seed();
    applyNotificationPush(queryClient, USER, push());
    applyNotificationPush(queryClient, USER, push());

    const list = queryClient.getQueryData<NotificationPages>(listKey);
    expect(list?.pages[0]?.items).toHaveLength(2);
    expect(queryClient.getQueryData(countKey)).toBe(5);
  });

  it("ignores a push for a notification already loaded from the list", () => {
    seed();
    applyNotificationPush(queryClient, USER, push({ id: "old-1" }));

    expect(queryClient.getQueryData<NotificationPages>(listKey)?.pages[0]?.items).toHaveLength(1);
    expect(queryClient.getQueryData(countKey)).toBe(4);
  });

  it("does not count a push that arrives already read", () => {
    seed();
    applyNotificationPush(queryClient, USER, push({ status: 2 }));

    expect(queryClient.getQueryData<NotificationPages>(listKey)?.pages[0]?.items).toHaveLength(2);
    expect(queryClient.getQueryData(countKey)).toBe(4);
  });

  it("only refreshes the badge when the list was never loaded (panel never opened)", () => {
    queryClient.setQueryData(countKey, 4);
    applyNotificationPush(queryClient, USER, push());

    expect(queryClient.getQueryData(listKey)).toBeUndefined();
    expect(queryClient.getQueryState(countKey)?.isInvalidated).toBe(true);
  });

  it("refetches instead of inserting when the push has no id", () => {
    seed();
    applyNotificationPush(queryClient, USER, push({ id: null }));

    expect(queryClient.getQueryData<NotificationPages>(listKey)?.pages[0]?.items).toHaveLength(1);
    expect(queryClient.getQueryState(listKey)?.isInvalidated).toBe(true);
    expect(queryClient.getQueryState(countKey)?.isInvalidated).toBe(true);
  });

  it("never touches another user's cache", () => {
    const other = notificationKeys.list("user-2");
    queryClient.setQueryData<NotificationPages>(other, {
      pageParams: [null],
      pages: [{ items: [], nextCursor: null, hasMore: false }],
    });
    applyNotificationPush(queryClient, USER, push());

    expect(queryClient.getQueryData<NotificationPages>(other)?.pages[0]?.items).toHaveLength(0);
  });
});
