"use client";

import { useMemo, useState } from "react";
import { useCommandPalette } from "@novacore-ecosystem/frontend-next-shadcn";
import { usePathname, useRouter } from "next/navigation";

import { useLogoutMutation } from "@/features/auth";
import { useNotificationRealtime } from "@/features/notification";
import { useAppTranslation } from "@/shared/i18n";
import { buildNavigationConfig } from "@/shared/layout/navigation";
import { useSidebarPreferences } from "@/shared/layout/useSidebarPreferences";
import { useSessionStore } from "@/shared/stores/session.store";
import { useThemeMode } from "@/shared/theme";

export function useAdminShell() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useAppTranslation();
  const user = useSessionStore((state) => state.user);
  const ownedPermissions = useSessionStore((state) => state.user?.permissions ?? []);
  const logoutMutation = useLogoutMutation();
  const { theme, toggleTheme } = useThemeMode();
  const commandPalette = useCommandPalette();
  const navigationConfig = useMemo(() => buildNavigationConfig(t), [t]);
  const sidebarPreferences = useSidebarPreferences();
  const [aboutOpen, setAboutOpen] = useState(false);

  useNotificationRealtime(user?.id);

  const userName = user?.name ?? "";
  const userRole = user?.roles[0]
    ? user.roles[0][0]?.toUpperCase() + user.roles[0].slice(1)
    : undefined;

  const logout = () => logoutMutation.mutate();
  const openProfile = () => router.push("/profile");
  const openSettings = () => router.push("/settings");
  const navigateTo = (href?: string) => {
    if (href) router.push(href);
  };

  return {
    pathname,
    t,
    userId: user?.id,
    userName,
    userRole,
    userEmail: user?.email,
    ownedPermissions,
    isDark: theme === "dark",
    toggleTheme,
    isLoggingOut: logoutMutation.isPending,
    commandPalette,
    navigationConfig,
    sidebarPreferences,
    aboutOpen,
    setAboutOpen,
    logout,
    openProfile,
    openSettings,
    navigateTo,
  };
}
