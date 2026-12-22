"use client";

import { useCallback } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { InitialAuthState } from "@/features/auth/initial-auth-state";

import { authService } from "@/features/auth/api/auth.service";
import { useSessionStore, type SignOutReason } from "@/shared/stores/session.store";
import type { LoginFormValues } from "@/features/auth/auth.schema";

export const sessionKeys = {
  all: ["session"] as const,
  bootstrap: () => [...sessionKeys.all, "bootstrap"] as const,
};

/**
 * Runs once per app load, gated by `initialAuthState` (computed server-side from request
 * cookies — see `(admin)/layout.tsx`) so it only calls `/auth/refresh-token` when actually
 * needed, not on every F5. See `authService.bootstrapSession`'s doc comment.
 */
export function useSessionBootstrapQuery(initialAuthState: InitialAuthState) {
  const setAuthenticated = useSessionStore((state) => state.setAuthenticated);
  const setUnauthenticated = useSessionStore((state) => state.setUnauthenticated);

  return useQuery({
    queryKey: sessionKeys.bootstrap(),
    queryFn: async () => {
      const user = await authService.bootstrapSession(initialAuthState);
      if (user) setAuthenticated(user);
      else setUnauthenticated();
      return user;
    },
    staleTime: Infinity,
    retry: false,
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();
  const setAuthenticated = useSessionStore((state) => state.setAuthenticated);

  return useMutation({
    mutationFn: (values: LoginFormValues) => authService.login(values),
    onSuccess: (user) => {
      setAuthenticated(user);
      queryClient.setQueryData(sessionKeys.bootstrap(), user);
    },
  });
}

/**
 * Ends the local session: drops every cached query (all of it is user-scoped server data, so a
 * different account signing in next must never see it), marks the session unauthenticated, and lets
 * the authenticated shell unmount — which also stops the realtime connection.
 */
export function useEndSession() {
  const queryClient = useQueryClient();
  const setUnauthenticated = useSessionStore((state) => state.setUnauthenticated);

  return useCallback(
    (reason?: SignOutReason) => {
      queryClient.clear();
      queryClient.setQueryData(sessionKeys.bootstrap(), null);
      setUnauthenticated(reason);
    },
    [queryClient, setUnauthenticated],
  );
}

export function useLogoutMutation() {
  const endSession = useEndSession();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => endSession(),
  });
}
