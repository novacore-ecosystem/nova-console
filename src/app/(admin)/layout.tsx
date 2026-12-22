import { cookies } from "next/headers";

import { RequireAuth } from "@/features/auth";
import type { InitialAuthState } from "@/features/auth/initial-auth-state";
import { AdminShell } from "@/shared/layout";
import { SESSION_COOKIE, isTokenLive } from "@/shared/lib/server/session";

/**
 * Reads the session cookie once, server-side, and passes the result down to `RequireAuth` as a
 * render hint only: access to (admin) routes is still enforced by the real session check.
 */
export default async function AdminAreaLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const hasAccessToken = isTokenLive(cookieStore.get(SESSION_COOKIE)?.value);
  const initialAuthState: InitialAuthState = { hasAccessToken, hasRefreshToken: false, needsRefresh: false };

  return (
    <RequireAuth initialAuthState={initialAuthState}>
      <AdminShell>{children}</AdminShell>
    </RequireAuth>
  );
}
