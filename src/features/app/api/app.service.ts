import type { PaginatedResult } from "@novacore-ecosystem/frontend-foundation";

import {
  createApp,
  getApp,
  listApps,
  updateApp,
  type AppDetailDto,
  type AppSummaryDto,
  type CreateAppInput,
  type ListAppsParams,
  type UpdateAppInput,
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
  /** The update replaces the whole resource, so the stored description is read and sent back */
  async setActive(id: string, isActive: boolean): Promise<void> {
    const app = await getApp(id);
    return updateApp(id, { name: app.name, description: app.description, isActive });
  },
};
