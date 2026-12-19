type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Builds the smallest merge patch that turns `before` into `after`: only changed keys, a removed
 * key becomes null, objects recurse, arrays and scalars are replaced. Returns null when equal.
 */
export function buildMergePatch(before: unknown, after: unknown): Json | null {
  const from = isObject(before) ? before : {};
  const to = isObject(after) ? after : {};
  const patch: Json = {};

  for (const key of Object.keys(to)) {
    const next = to[key];
    const previous = from[key];
    if (same(previous, next)) continue;

    if (isObject(next) && isObject(previous)) {
      const nested = buildMergePatch(previous, next);
      if (nested) patch[key] = nested;
    } else {
      patch[key] = next;
    }
  }

  for (const key of Object.keys(from)) {
    if (!(key in to)) patch[key] = null;
  }

  return Object.keys(patch).length > 0 ? patch : null;
}
