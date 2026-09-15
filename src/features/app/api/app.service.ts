import type { PaginatedResult } from "@novacore/frontend-foundation";

import {
  createApp,
  deleteApp,
  getApp,
  listApps,
  updateApp,
  upsertAppTranslation,
  type AppDetailDto,
  type AppSummaryDto,
  type CreateAppInput,
  type ListAppsParams,
  type UpdateAppInput,
  type UpsertAppTranslationInput,
} from "@/services/app";

export const appService = {
  async list(params: ListAppsParams): Promise<PaginatedResult<AppSummaryDto>> {
    return listApps(params);
  },
  async getById(id: string): Promise<AppDetailDto> {
    return getApp(id);
  },
  async create(input: CreateAppInput): Promise<string> {
    return createApp(input);
  },
  async update(id: string, input: UpdateAppInput): Promise<void> {
    return updateApp(id, input);
  },
  async delete(id: string): Promise<void> {
    return deleteApp(id);
  },
  async upsertTranslation(id: string, input: UpsertAppTranslationInput): Promise<void> {
    return upsertAppTranslation(id, input);
  },
};
