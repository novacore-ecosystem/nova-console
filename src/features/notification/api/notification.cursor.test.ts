import { InfiniteQueryObserver, QueryClient } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { listMyNotifications } from "@/services/notification";
import {
  NOTIFICATION_PAGE_SIZE,
  notificationListOptions,
} from "@/features/notification/api/notification.queries";
import type { CursorPage, NotificationDto } from "@/services/notification";

vi.mock("@/services/notification", () => ({
  listMyNotifications: vi.fn(),
  getUnreadNotificationCount: vi.fn(),
  markNotificationAsRead: vi.fn(),
}));

const item = (id: string): NotificationDto => ({
  id,
  category: "c",
  type: "t",
  title: id,
  body: "",
  priority: "normal",
  status: "unread",
  createdAt: "2026-09-22T00:00:00Z",
});

const page = (
  ids: string[],
  nextCursor: string | null,
  hasMore: boolean,
): CursorPage<NotificationDto> => ({
  items: ids.map(item),
  nextCursor,
  hasMore,
});

describe("notification cursor loading", () => {
  const list = vi.mocked(listMyNotifications);
  let queryClient: QueryClient;

  beforeEach(() => {
    list.mockReset();
    queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  });

  it("starts with a null cursor, then follows nextCursor while keeping already loaded pages", async () => {
    list
      .mockResolvedValueOnce(page(["3", "2"], "cur-1", true))
      .mockResolvedValueOnce(page(["1"], null, false));
    const observer = new InfiniteQueryObserver(queryClient, notificationListOptions("u"));

    const first = await observer.fetchNextPage();
    expect(list).toHaveBeenNthCalledWith(1, { cursor: null, limit: NOTIFICATION_PAGE_SIZE });
    expect(first.data?.pages).toHaveLength(1);
    expect(first.hasNextPage).toBe(true);

    const second = await observer.fetchNextPage();
    expect(list).toHaveBeenNthCalledWith(2, { cursor: "cur-1", limit: NOTIFICATION_PAGE_SIZE });
    expect(list).toHaveBeenCalledTimes(2);
    expect(second.data?.pages.flatMap((p) => p.items.map((i) => i.id))).toEqual(["3", "2", "1"]);
    expect(second.hasNextPage).toBe(false);
  });

  it("does not offer another page when hasMore is false even if a cursor is present", async () => {
    list.mockResolvedValueOnce(page(["1"], "stale-cursor", false));
    const observer = new InfiniteQueryObserver(queryClient, notificationListOptions("u"));

    const result = await observer.fetchNextPage();

    expect(result.hasNextPage).toBe(false);
  });

  it("keeps loaded pages and the cursor when a next-page request fails, so it can be retried", async () => {
    list
      .mockResolvedValueOnce(page(["2"], "cur-1", true))
      .mockRejectedValueOnce(new Error("network"))
      .mockResolvedValueOnce(page(["1"], null, false));
    const observer = new InfiniteQueryObserver(queryClient, notificationListOptions("u"));

    await observer.fetchNextPage();
    const failed = await observer.fetchNextPage();
    expect(failed.data?.pages).toHaveLength(1);
    expect(failed.hasNextPage).toBe(true);

    const retried = await observer.fetchNextPage();
    expect(list).toHaveBeenLastCalledWith({ cursor: "cur-1", limit: NOTIFICATION_PAGE_SIZE });
    expect(retried.data?.pages).toHaveLength(2);
  });
});
