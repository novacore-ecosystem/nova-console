import type { InitialAuthState } from "@/features/auth/initial-auth-state";

import { getCurrentUser, login, logout, refreshToken, type LoginRequestDto } from "@/services/auth";
import type { LoginFormValues } from "@/features/auth/auth.schema";

export const authService = {
  async login(values: LoginFormValues) {
    const request: LoginRequestDto = { username: values.username, password: values.password };
    await login(request);
    return getCurrentUser();
  },
  async logout() {
    await logout();
  },
  /**
   * Resolves the current session, or null if none exists. Never throws.
   *
   * Only calls refresh-token when `initialAuthState.needsRefresh` says so (built server-side
   * from the request's cookies, see `(admin)/layout.tsx`) - replaces the old unconditional
   * "refresh-probe on every app load" (see docs/decisions/README.md's now-outdated "Session
   * bootstrap probes refresh-token" note), which called `/auth/refresh-token` on every page
   * load even when the access token cookie was already valid. A true guest (neither cookie
   * present) resolves to `null` immediately, with no network call at all.
   */
  async bootstrapSession(initialAuthState: InitialAuthState) {
    if (!initialAuthState.hasAccessToken && !initialAuthState.hasRefreshToken) return null;

    try {
      if (initialAuthState.needsRefresh) await refreshToken();
      return await getCurrentUser();
    } catch {
      return null;
    }
  },
};
