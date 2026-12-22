import { createRealtimeClient, HttpError } from "@novacore-ecosystem/frontend-foundation";

import { env } from "@/shared/lib/env";
import { refreshToken } from "@/services/auth";
import { createNotificationHub } from "@/shared/lib/realtime/notification-hub";

/** The app's single `GlobalHub` connection — components subscribe to it, they never build their own. */
export const notificationHub = createNotificationHub({
  createTransport: () =>
    createRealtimeClient({ hubUrl: env.notificationHubUrl, withCredentials: true }),
  refreshSession: refreshToken,
  isAuthError: (error) =>
    error instanceof HttpError && (error.status === 401 || error.status === 403),
});
