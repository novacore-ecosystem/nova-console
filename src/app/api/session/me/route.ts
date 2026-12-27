import { type NextRequest } from "next/server";

import { appSession, cookieReader } from "@/shared/lib/server/session";

/** Session probe: 200 while signed in, renewing an expired access token */
export async function POST(request: NextRequest): Promise<Response> {
  const session = await appSession.resolve(
    cookieReader(request.cookies),
    request.headers);
  const response = session.accessToken
    ? Response.json({ success: true, data: {} })
    : Response.json({ success: false }, { status: 401 });
  for (const cookie of session.cookies)
    response.headers.append("set-cookie", cookie);
  return response;
}
