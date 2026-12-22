import fs from "node:fs";
import path from "node:path";
import {
  createTranslator,
  TRANSLATION_RESOURCES,
  type Locale,
} from "@novacore-ecosystem/frontend-foundation";
import { describe, expect, it } from "vitest";

import { flattenDictionary } from "@/shared/i18n/flatten";
import { APP_DICTIONARY } from "@/shared/i18n/dictionary";

const SRC_ROOT = path.resolve(__dirname, "../..");
const LOCALES = ["en", "vi", "zh-CN"] as const;

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) && !/\.test\./.test(entry.name) ? [full] : [];
  });
}

/** Literal keys passed to `t("...")`. Dynamic keys (template literals) are covered by the explicit list below. */
function usedKeys(): Map<string, string> {
  const keys = new Map<string, string>();
  for (const file of sourceFiles(SRC_ROOT)) {
    const source = fs.readFileSync(file, "utf8");
    for (const match of source.matchAll(/\bt\(\s*"([a-zA-Z][\w]*(?:\.[\w]+)+)"/g)) {
      keys.set(match[1] as string, path.relative(SRC_ROOT, file));
    }
  }
  return keys;
}

const flat = (locale: string): Record<string, string> =>
  flattenDictionary(APP_DICTIONARY[locale] ?? {}) as Record<string, string>;

const foundationHas = (key: string) =>
  key in (flattenDictionary(TRANSLATION_RESOURCES.en) as Record<string, string>);

const params = (text: string) =>
  [...text.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((match) => match[1]).sort();

describe("application dictionary", () => {
  it("defines every literal key the source uses, in every locale (or gets it from the shared fallback)", () => {
    const missing: string[] = [];
    for (const [key, file] of usedKeys()) {
      if (foundationHas(key)) continue;
      for (const locale of LOCALES)
        if (!flat(locale)[key]) missing.push(`${locale}: ${key} (${file})`);
    }
    expect(missing).toEqual([]);
  });

  it("covers the dynamically built keys", () => {
    const dynamic = [
      ...["string", "number", "boolean", "null"].map((type) => `tenant.config.fields.type.${type}`),
      ...["active", "revoked", "expired"].map((status) => `tenantClient.status.${status}`),
      "profile.account.name",
      "profile.account.email",
      "profile.account.roles",
      "profile.avatar.errors.invalidFile",
    ];
    for (const locale of LOCALES)
      for (const key of dynamic) expect(flat(locale)[key], `${locale}: ${key}`).toBeTruthy();
  });

  it("has no empty values and the same placeholders in every locale", () => {
    const en = flat("en");
    for (const locale of LOCALES) {
      const dictionary = flat(locale);
      expect(Object.keys(dictionary).sort()).toEqual(Object.keys(en).sort());
      for (const [key, value] of Object.entries(dictionary)) {
        expect(value.trim(), `${locale}: ${key}`).not.toBe("");
        expect(params(value), `${locale}: ${key}`).toEqual(params(en[key] as string));
      }
    }
  });

  it("resolves and interpolates through the shared translator per locale, falling back to English defaults", () => {
    const translate = (locale: Locale) =>
      createTranslator(
        { layers: [APP_DICTIONARY, TRANSLATION_RESOURCES] },
        { locale, onMissingKey: "key" },
      );

    expect(translate("en" as Locale)("tenant.delete.description", { name: "Acme" })).toContain(
      '"Acme"',
    );
    expect(translate("vi" as Locale)("tenant.delete.description", { name: "Acme" })).toContain(
      "Acme",
    );
    expect(translate("vi" as Locale)("tenant.delete.title")).toBe("Xóa tenant?");
    expect(translate("zh-CN" as Locale)("tenant.delete.title")).toBe("删除租户？");
    // Shared foundation keys still resolve through the fallback layer.
    expect(translate("vi" as Locale)("common.actions.cancel")).toBe("Hủy");
  });
});
