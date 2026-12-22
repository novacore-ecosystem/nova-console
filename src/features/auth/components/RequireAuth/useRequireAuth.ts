"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { InitialAuthState } from "@/features/auth/initial-auth-state";

import { useSessionBootstrapQuery } from "@/features/auth/api/auth.queries";
import { useSessionStore } from "@/shared/stores/session.store";

export function useRequireAuth(initialAuthState: InitialAuthState) {
  const router = useRouter();
  const { isLoading } = useSessionBootstrapQuery(initialAuthState);
  const status = useSessionStore((state) => state.status);

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  return {
    isChecking: isLoading || status === "unknown",
    isAuthenticated: status === "authenticated",
  };
}
