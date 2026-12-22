import { describe, expect, it } from "vitest";

import { parseConnectionString } from "./connection-string";

describe("parseConnectionString", () => {
  it("splits the usual Npgsql keys", () => {
    const result = parseConnectionString("Host=db;Port=5432;Database=accounts;Username=app;Password=p;SSL Mode=Require");

    expect(result).toEqual({
      ok: true,
      value: {
        host: "db",
        port: "5432",
        database: "accounts",
        username: "app",
        password: "p",
        options: { "ssl mode": "Require" },
      },
    });
  });

  it("accepts synonym keys", () => {
    const result = parseConnectionString("Server=h;Initial Catalog=d;User Id=u;Pwd=p");

    expect(result.ok && result.value.host).toBe("h");
    expect(result.ok && result.value.username).toBe("u");
  });

  it("keeps an equals sign inside a value", () => {
    const result = parseConnectionString("Host=h;Database=d;Password=a=b");

    expect(result.ok && result.value.password).toBe("a=b");
  });

  it.each([
    ["", "empty"],
    ["not a connection string", "format"],
    ["Database=d", "host"],
    ["Host=h", "database"],
    ["Host=h;Database=d;Port=abc", "port"],
    ["Host=h;Database=d;Port=70000", "port"],
  ])("rejects %j as %s", (input, reason) => {
    expect(parseConnectionString(input)).toEqual({ ok: false, reason });
  });
});
