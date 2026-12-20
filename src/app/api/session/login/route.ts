import { type NextRequest } from "next/server";

import { serverApiOrigin } from "@/shared/lib/env";
import { SESSION_COOKIE, tokenExpiry } from "@/shared/lib/server/session";

interface LoginEnvelope {
  success?: boolean;
  message?: string;
  data?: { accessToken?: string };
}

/** Exchanges operator credentials with the account service and stores the token in an httpOnly cookie */
export async function POST(request: NextRequest): Promise<Response> {
  const origin = serverApiOrigin();
  if (!origin)
    return Response.json(
      { success: false, message: "API proxy is not configured." },
      { status: 500 },
    );

  const credentials = (await request.json().catch(() => null)) as {
    username?: string;
    password?: string;
  } | null;
  const rootClientKey = process.env.NEXT_PUBLIC_ROOT_CLIENT_KEY?.trim();

  let upstream: Response;
  try {
    upstream = await fetch(`${origin}/api/accounts/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        ...(rootClientKey ? { "x-tenant-client-key": rootClientKey } : {}),
      },
      body: JSON.stringify({
        identifier: credentials?.username ?? "",
        password: credentials?.password ?? "",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
  } catch (error) {
    console.error(`[session/login] fetch to ${origin} failed`, error);
    return Response.json({ success: false, message: "Backend is unreachable." }, { status: 502 });
  }

  const envelope = (await upstream.json().catch(() => null)) as LoginEnvelope | null;
  const token = envelope?.data?.accessToken;
  if (!upstream.ok || !token) {
    return Response.json(envelope ?? { success: false }, {
      status: upstream.ok ? 401 : upstream.status,
    });
  }

  const expiry = tokenExpiry(token);
  const response = Response.json({ success: true, data: {} });
  response.headers.append(
    "set-cookie",
    [
      `${SESSION_COOKIE}=${token}`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      process.env.NODE_ENV === "production" ? "Secure" : "",
      expiry ? `Expires=${new Date(expiry).toUTCString()}` : "",
    ]
      .filter(Boolean)
      .join("; "),
  );
  return response;
}
