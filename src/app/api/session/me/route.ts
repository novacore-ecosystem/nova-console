import { cookies } from "next/headers";

import { SESSION_COOKIE, isTokenLive } from "@/shared/lib/server/session";

/** Session probe: 200 while the cookie holds an unexpired token, 401 otherwise */
export async function POST(): Promise<Response> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!isTokenLive(token)) return Response.json({ success: false }, { status: 401 });
  return Response.json({ success: true, data: {} });
}
