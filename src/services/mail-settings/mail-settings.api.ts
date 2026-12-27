import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type {
  MailOutcomeDto,
  MailSettingsDto,
  SaveMailSettingsDto,
} from "./mail-settings.types";

const PATH = "/notifications/admin/mail-settings";

export async function getMailSettings(): Promise<MailSettingsDto> {
  const response = await httpClient.get<ApiResponse<MailSettingsDto>>(PATH);
  return unwrapApiResponse(response);
}

export async function saveMailSettings(dto: SaveMailSettingsDto): Promise<void> {
  await httpClient.put(PATH, dto);
}

export async function sendTestMail(to: string): Promise<MailOutcomeDto> {
  const response = await httpClient.post<ApiResponse<MailOutcomeDto>>(
    `${PATH}/test`,
    { to });
  return unwrapApiResponse(response);
}
