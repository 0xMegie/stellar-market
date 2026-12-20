/**
 * Returns a route-safe id, or null when the value is absent or a serialized
 * placeholder such as the literal strings "null" and "undefined".
 */
export function usableId(value: unknown): string | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : null;
  }
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed === "" || trimmed === "null" || trimmed === "undefined") return null;
  return trimmed;
}
