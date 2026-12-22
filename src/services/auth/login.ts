import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/auth/_base";

/** Operator credentials; an operator is a host account of the account service */
export interface LoginRequestDto {
  username: string;
  password: string;
}

/** `POST /api/session/login`; the server route stores the token in an httpOnly cookie */
export async function login(request: LoginRequestDto): Promise<void> {
  const response = await httpClient.post<ApiResponse<object>>(`${BASE_PATH}/login`, request);
  unwrapApiResponse(response);
}
