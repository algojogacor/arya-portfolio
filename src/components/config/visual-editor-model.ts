export const ADMIN_WORKSPACES = [
  { id: "settings", label: "Content & settings" },
  { id: "projects", label: "Projects" },
  { id: "notes", label: "Notes" },
  { id: "guestbook", label: "Guestbook" },
  { id: "revisions", label: "Revisions" },
] as const;

export type AdminWorkspaceId = (typeof ADMIN_WORKSPACES)[number]["id"];

export const SETTINGS_COLLECTION_PRESETS = [
  { path: "skills", label: "Add skill", selectField: "", value: "New skill" },
  { path: "experience", label: "Add experience", selectField: "role", value: { role: "New role", organization: "Organization", period: "Period" } },
  { path: "signals", label: "Add signal", selectField: "label", value: { value: "00", label: "New signal", detail: "Describe this signal." } },
  { path: "achievements", label: "Add achievement", selectField: "title", value: { title: "New achievement", event: "", organizer: "", result: "Result", date: "", description: "", certificateUrl: null, imageUrl: null } },
  { path: "milestones", label: "Add milestone", selectField: "title", value: { period: "Year", title: "New milestone", description: "", tags: [] } },
  { path: "education", label: "Add education", selectField: "title", value: { year: "Year", title: "Institution", subtitle: "Program", description: "", current: false } },
  { path: "languages", label: "Add language", selectField: "name", value: { name: "Language", level: "Level" } },
  { path: "skillCategories", label: "Add skill category", selectField: "title", value: { title: "New category", skills: [] } },
  { path: "currentBuilding", label: "Add current build", selectField: "name", value: { name: "New project", description: "", status: "Draft", tech: [] } },
  { path: "nowFocus", label: "Add focus item", selectField: "label", value: { label: "New focus", detail: "" } },
  { path: "nowVibe", label: "Add context item", selectField: "label", value: { label: "New context", detail: "" } },
  { path: "toolCategories", label: "Add tool category", selectField: "title", value: { title: "New tool category", tools: [] } },
  { path: "testimonials", label: "Add feedback", selectField: "author", value: { quote: "", author: "Author", role: "Role", visible: false } },
] as const;

export type SettingsCollectionPreset = (typeof SETTINGS_COLLECTION_PRESETS)[number];

export function collectionRowKey(collection: string, index: number) {
  return `${collection}:${index}`;
}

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
