"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { notificationHub } from "@/shared/lib/realtime";
import {
  applyNotificationPush,
  resyncNotifications,
} from "@/features/notification/notification.realtime";

/**
 * Owns the `GlobalHub` connection for the lifetime of an authenticated user: connects once the
 * session exists, and on cleanup (logout, user change, unmount) detaches its handlers and stops the
 * connection. Mount it exactly once, in the authenticated shell.
 */
export function useNotificationRealtime(userId: string | undefined) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!userId) return;

    const offNotification = notificationHub.onNotification((push) =>
      applyNotificationPush(queryClient, userId, push),
    );
    const offResync = notificationHub.onResync(() => resyncNotifications(queryClient, userId));
    notificationHub.start();

    return () => {
      offNotification();
      offResync();
      void notificationHub.stop();
    };
  }, [userId, queryClient]);
}
