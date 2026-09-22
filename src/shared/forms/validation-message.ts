/**
 * Validation messages in schemas are translation keys (optionally with interpolation params), resolved
 * at render time so they follow the active locale rather than the one active when the schema module
 * loaded. `msg("validation.maxLength", { max: 200 })` keeps params next to the key without a second
 * side channel; a plain key is passed through unchanged.
 */
export function msg(key: string, params?: Record<string, string | number>): string {
  return params ? JSON.stringify({ key, params }) : key;
}

export interface ParsedValidationMessage {
  key: string;
  params?: Record<string, string | number>;
}

export function parseValidationMessage(message: string): ParsedValidationMessage {
  if (!message.startsWith("{")) return { key: message };
  try {
    const parsed = JSON.parse(message) as ParsedValidationMessage;
    return typeof parsed.key === "string" ? parsed : { key: message };
  } catch {
    return { key: message };
  }
}
