export interface ParsedConnection {
  host: string;
  port: string;
  database: string;
  username: string;
  password: string;
  options: Record<string, string>;
}

export type ParseResult =
  | { ok: true; value: ParsedConnection }
  | { ok: false; reason: "empty" | "format" | "host" | "database" | "port" };

const HOST = ["host", "server"];
const PORT = ["port"];
const DATABASE = ["database", "initial catalog"];
const USERNAME = ["username", "user id", "user", "uid"];
const PASSWORD = ["password", "pwd"];
const KNOWN = [...HOST, ...PORT, ...DATABASE, ...USERNAME, ...PASSWORD];

/** Reads a `key=value;key=value` connection string into the editable parts */
export function parseConnectionString(raw: string): ParseResult {
  const text = raw.trim();
  if (!text) return { ok: false, reason: "empty" };

  const pairs = new Map<string, string>();
  for (const segment of text.split(";")) {
    if (!segment.trim()) continue;

    const index = segment.indexOf("=");
    if (index <= 0) return { ok: false, reason: "format" };

    pairs.set(segment.slice(0, index).trim().toLowerCase(), segment.slice(index + 1).trim());
  }

  const pick = (keys: string[]) => keys.map((k) => pairs.get(k)).find((v) => v !== undefined) ?? "";
  const value: ParsedConnection = {
    host: pick(HOST),
    port: pick(PORT),
    database: pick(DATABASE),
    username: pick(USERNAME),
    password: pick(PASSWORD),
    options: Object.fromEntries([...pairs].filter(([k]) => !KNOWN.includes(k))),
  };

  if (!value.host) return { ok: false, reason: "host" };
  if (!value.database) return { ok: false, reason: "database" };

  const port = Number(value.port);
  const isPortInvalid = value.port !== "" && !(Number.isInteger(port) && port >= 1 && port <= 65535);
  if (isPortInvalid) return { ok: false, reason: "port" };

  return { ok: true, value };
}
