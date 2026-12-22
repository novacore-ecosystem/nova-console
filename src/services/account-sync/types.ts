/** Mirrors Accounts' `SyncEventDto`; the status is null until the event ran once. */
export interface SyncEventDto {
  code: string;
  lastStatus: "Succeeded" | "Failed" | null;
  lastRunAt: string | null;
  lastSucceededAt: string | null;
  lastError: string | null;
  runs: number;
}
