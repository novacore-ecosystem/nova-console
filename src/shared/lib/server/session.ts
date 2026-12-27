import {
  createAppSession,
  type CookieReader,
} from "@novacore-ecosystem/frontend-next/session";

import { serverApiOrigin } from "@/shared/lib/env";

/** Operator session; `AccessToken` is only a copy for the realtime hubs */
export const appSession = createAppSession({
  gatewayUrl: serverApiOrigin(),
  authPath: "/api/accounts",
  sessionCookie: "NovaConsoleSession",
  refreshCookie: "NovaConsoleRefresh",
  mirrorCookie: "AccessToken",
  clientKey: process.env.NEXT_PUBLIC_ROOT_CLIENT_KEY?.trim(),
  secureCookies: process.env.NODE_ENV === "production",
});

export function cookieReader(jar: {
  get(name: string): { value: string } | undefined;
}): CookieReader {
  return name => jar.get(name)?.value;
}
