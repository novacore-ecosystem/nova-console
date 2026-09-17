"use client";

import type { ReactNode } from "react";
import { LoadingState, type InitialAuthState } from "@novacore/frontend-next-shadcn";

import { useRequireAuth } from "@/features/auth/components/RequireAuth/useRequireAuth";

interface RequireAuthProps {
  children: ReactNode;
  /** Computed server-side from request cookies (`(admin)/layout.tsx`) — see `useSessionBootstrapQuery`'s doc comment for why this replaces the old unconditional refresh probe. */
  initialAuthState: InitialAuthState;
}

/** Protects (admin) routes — see docs/reference/authentication.md and rules/architecture.md. */
export function RequireAuth({ children, initialAuthState }: RequireAuthProps) {
  const { isChecking, isAuthenticated } = useRequireAuth(initialAuthState);

  if (isChecking) return <LoadingState />;
  if (!isAuthenticated) return null;

  return <>{children}</>;
}
