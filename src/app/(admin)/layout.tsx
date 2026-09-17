import { cookies } from "next/headers";
import { AUTH_COOKIE_NAMES, buildInitialAuthState } from "@novacore/frontend-next-shadcn";

import { RequireAuth } from "@/features/auth";
import { AdminShell } from "@/shared/layout";

/**
 * Reads the request's auth cookies once, server-side, and passes the resulting render hint
 * down to `RequireAuth` — the initial-page-load optimization that lets `useSessionBootstrapQuery`
 * skip calling `/auth/refresh-token` on an F5 where the access token cookie is still valid. See
 * `InitialAuthState`'s doc comment (`@novacore/frontend-next-shadcn`) for why this is a render
 * hint only, never an authorization decision — access to (admin) routes is still enforced by
 * `RequireAuth`'s actual session check.
 */
export default async function AdminAreaLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const initialAuthState = buildInitialAuthState({
    accessToken: cookieStore.get(AUTH_COOKIE_NAMES.accessToken)?.value,
    refreshToken: cookieStore.get(AUTH_COOKIE_NAMES.refreshToken)?.value,
  });

  return (
    <RequireAuth initialAuthState={initialAuthState}>
      <AdminShell>{children}</AdminShell>
    </RequireAuth>
  );
}
