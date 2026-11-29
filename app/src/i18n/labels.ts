// Display labels for values stored in Portuguese in the database (they are the canonical keys:
// filters and queries keep using them). Unknown values (e.g. a custom muscle) show as stored.
import i18n from "./index";

export type CatalogKind =
  "muscle" | "equipment" | "category" | "difficulty" | "setType" | "tier";

function lookup(ns: string, path: string): unknown {
  return i18n.getResource(i18n.language, ns, path);
}

export function catalogLabel(kind: CatalogKind, value: string): string {
  const label = lookup("common", `${kind}.${value}`);
  return typeof label === "string" ? label : value;
}

/** Achievement name/description by id; falls back to what the server sent. */
export function achievementText(
  id: string,
  field: "name" | "description",
  fallback: string,
): string {
  const text = lookup("achievements", `${id}.${field}`);
  return typeof text === "string" ? text : fallback;
}
