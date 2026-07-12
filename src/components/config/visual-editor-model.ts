export const ADMIN_WORKSPACES = [
  { id: "settings", label: "Content & settings" },
  { id: "projects", label: "Projects" },
  { id: "notes", label: "Notes" },
  { id: "guestbook", label: "Guestbook" },
  { id: "revisions", label: "Revisions" },
] as const;

export type AdminWorkspaceId = (typeof ADMIN_WORKSPACES)[number]["id"];

type JsonRecord = Record<string, unknown>;

export function updateAtPath<T extends JsonRecord>(source: T, path: string, value: string): T {
  const parts = path.split(".").filter(Boolean);
  if (!parts.length) return source;

  const clone = structuredClone(source);
  let cursor: unknown = clone;

  for (let index = 0; index < parts.length - 1; index += 1) {
    const part = parts[index];
    if (Array.isArray(cursor)) {
      cursor = cursor[Number(part)];
    } else if (cursor && typeof cursor === "object") {
      cursor = (cursor as JsonRecord)[part];
    } else {
      return source;
    }
  }

  const finalPart = parts.at(-1)!;
  if (Array.isArray(cursor)) {
    cursor[Number(finalPart)] = value;
  } else if (cursor && typeof cursor === "object") {
    (cursor as JsonRecord)[finalPart] = value;
  }

  return clone;
}

export function signalIndexFromPath(path: string): number | null {
  const match = /^signals\.(\d+)(?:\.|$)/.exec(path);
  if (!match) return null;
  const index = Number(match[1]);
  return Number.isInteger(index) ? index : null;
}
