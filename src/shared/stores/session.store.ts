import { create } from "zustand";
import type { CurrentUser } from "@/services/auth";

type SessionStatus = "unknown" | "authenticated" | "unauthenticated";

/** Why the session ended when it wasn't a plain logout — lets the login screen explain itself. */
export type SignOutReason = "passwordChanged";

interface SessionState {
  status: SessionStatus;
  user: CurrentUser | null;
  signOutReason: SignOutReason | null;
  setAuthenticated: (user: CurrentUser) => void;
  setUnauthenticated: (reason?: SignOutReason) => void;
}

/**
 * The one deliberate exception to "server state lives in Query, not Zustand" — see
 * docs/reference/authentication.md. Written only from the session bootstrap query and
 * the login/logout mutations (features/auth/api/auth.queries.ts).
 */
export const useSessionStore = create<SessionState>((set) => ({
  status: "unknown",
  user: null,
  signOutReason: null,
  setAuthenticated: (user) => set({ status: "authenticated", user, signOutReason: null }),
  setUnauthenticated: (reason) =>
    set({ status: "unauthenticated", user: null, signOutReason: reason ?? null }),
}));
