"use client";

import { useEffect, useState, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { AdminProvider, I18nProvider, NOVACORE_ADMIN_THEME } from "@novacore-ecosystem/frontend-next-shadcn";

import { createQueryClient } from "@/shared/lib/query/client";
import { AppTranslationProvider, APP_DICTIONARY } from "@/shared/i18n";
import { useLocaleStore } from "@/shared/stores/locale.store";
import { resolveInitialTheme } from "@/shared/theme";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient);
  const locale = useLocaleStore((state) => state.locale);
  const hydrateLocale = useLocaleStore((state) => state.hydrate);

  useEffect(() => hydrateLocale(), [hydrateLocale]);
  const [initialTheme] = useState(() => ({ ...NOVACORE_ADMIN_THEME, mode: resolveInitialTheme() }));

  return (
    <QueryClientProvider client={queryClient}>
      <AppTranslationProvider>
        {/*
          Synced to the same `useLocaleStore` that drives `AppTranslationProvider`/`useLocale()` —
          shared-package components (currently just `PermissionAssignment` on the Tenant Permission
          page) get the same built-in EN/VI/zh-CN copy the rest of the app uses, not a hardcoded
          English default. `translations={APP_DICTIONARY}` lets nova-console override a built-in key
          if it ever needs to; nothing does yet.
        */}
        <I18nProvider locale={locale} translations={APP_DICTIONARY}>
          {/* NovaCore Admin design baseline — see docs/reference/design-system.md.
              nova-console is the Root/Core Administration product; a future admin
              product overrides only `color` (e.g. `{ ...NOVACORE_ADMIN_THEME, color: "blue" }`). */}
          <AdminProvider theme={initialTheme}>{children}</AdminProvider>
        </I18nProvider>
      </AppTranslationProvider>
    </QueryClientProvider>
  );
}
