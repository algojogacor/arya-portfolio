import type { EditorTarget, PortfolioDraft } from "./types";

export type EditorHistory = {
  past: PortfolioDraft[];
  present: PortfolioDraft;
  future: PortfolioDraft[];
  labels: string[];
};

export type EditorHistoryAction =
  | { type: "commit"; draft: PortfolioDraft; label: string }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "reset"; draft: PortfolioDraft };

type JsonRecord = Record<string, unknown>;

export function createHistory(draft: PortfolioDraft): EditorHistory {
  return { past: [], present: structuredClone(draft), future: [], labels: [] };
}

export function editorHistoryReducer(state: EditorHistory, action: EditorHistoryAction): EditorHistory {
  if (action.type === "commit") {
    if (JSON.stringify(action.draft) === JSON.stringify(state.present)) return state;
    return {
      past: [...state.past, state.present].slice(-100),
      present: structuredClone(action.draft),
      future: [],
      labels: [...state.labels, action.label].slice(-100),
    };
  }
  if (action.type === "undo") {
    const previous = state.past.at(-1);
    if (!previous) return state;
    return {
      past: state.past.slice(0, -1),
      present: previous,
      future: [state.present, ...state.future].slice(0, 100),
      labels: state.labels.slice(0, -1),
    };
  }
  if (action.type === "redo") {
    const next = state.future[0];
    if (!next) return state;
    return {
      past: [...state.past, state.present].slice(-100),
      present: next,
      future: state.future.slice(1),
      labels: [...state.labels, "Redo"].slice(-100),
    };
  }
  return createHistory(action.draft);
}

export function getDraftValue(draft: PortfolioDraft, target: EditorTarget): unknown {
  const entity = findEntity(draft, target);
  if (!target.path) return entity;
  return readAtPath(entity, target.path);
}

export function updateDraftField(draft: PortfolioDraft, target: EditorTarget, value: unknown): PortfolioDraft {
  const next = structuredClone(draft);
  const entity = findEntity(next, target);
  if (!entity || !target.path) return draft;
  return writeAtPath(entity, target.path, value) ? next : draft;
}

export function removeDraftItem(draft: PortfolioDraft, target: EditorTarget): PortfolioDraft {
  const next = structuredClone(draft);
  if (!target.path && target.entity === "project" && target.entityId) {
    next.projects = next.projects.filter((project) => project.id !== target.entityId);
    return next;
  }
  if (!target.path && target.entity === "post" && target.entityId) {
    next.posts = next.posts.filter((post) => post.id !== target.entityId);
    return next;
  }
  const entity = findEntity(next, target);
  return entity && removeAtPath(entity, target.path) ? next : draft;
}

export function appendDraftItem(draft: PortfolioDraft, target: EditorTarget, value: unknown): PortfolioDraft {
  const next = structuredClone(draft);
  const collection = getDraftValue(next, target);
  if (!Array.isArray(collection)) return draft;
  collection.push(value);
  return next;
}

export function moveDraftItem(draft: PortfolioDraft, target: EditorTarget, offset: -1 | 1): PortfolioDraft {
  const next = structuredClone(draft);
  if (!target.path && target.entity === "project" && target.entityId) {
    return moveEntity(next, "projects", target.entityId, offset) ? next : draft;
  }
  if (!target.path && target.entity === "post" && target.entityId) {
    return moveEntity(next, "posts", target.entityId, offset) ? next : draft;
  }
  const entity = findEntity(next, target);
  return entity && moveAtPath(entity, target.path, offset) ? next : draft;
}

function findEntity(draft: PortfolioDraft, target: EditorTarget): unknown {
  if (target.entity === "settings") return draft.settings;
  if (target.entity === "project") return draft.projects.find((project) => project.id === target.entityId);
  return draft.posts.find((post) => post.id === target.entityId);
}

function pathParts(path: string) {
  return path.split(".").filter(Boolean);
}

function readAtPath(source: unknown, path: string): unknown {
  let cursor = source;
  for (const part of pathParts(path)) {
    if (Array.isArray(cursor)) cursor = cursor[Number(part)];
    else if (cursor && typeof cursor === "object") cursor = (cursor as JsonRecord)[part];
    else return undefined;
  }
  return cursor;
}

function parentAtPath(source: unknown, path: string): { parent: unknown; key: string } | null {
  const parts = pathParts(path);
  const key = parts.pop();
  if (!key) return null;
  let parent = source;
  for (const part of parts) {
    if (Array.isArray(parent)) parent = parent[Number(part)];
    else if (parent && typeof parent === "object") parent = (parent as JsonRecord)[part];
    else return null;
  }
  return { parent, key };
}

function writeAtPath(source: unknown, path: string, value: unknown) {
  const result = parentAtPath(source, path);
  if (!result) return false;
  if (Array.isArray(result.parent)) {
    const index = Number(result.key);
    if (!Number.isInteger(index) || index < 0 || index >= result.parent.length) return false;
    result.parent[index] = value;
    return true;
  }
  if (result.parent && typeof result.parent === "object" && !["__proto__", "prototype", "constructor"].includes(result.key)) {
    (result.parent as JsonRecord)[result.key] = value;
    return true;
  }
  return false;
}

function removeAtPath(source: unknown, path: string) {
  const result = parentAtPath(source, path);
  if (!result) return false;
  if (Array.isArray(result.parent)) {
    const index = Number(result.key);
    if (!Number.isInteger(index) || index < 0 || index >= result.parent.length) return false;
    result.parent.splice(index, 1);
    return true;
  }
  return false;
}

function moveAtPath(source: unknown, path: string, offset: -1 | 1) {
  const result = parentAtPath(source, path);
  if (!result || !Array.isArray(result.parent)) return false;
  const index = Number(result.key);
  const destination = index + offset;
  if (!Number.isInteger(index) || index < 0 || destination < 0 || destination >= result.parent.length) return false;
  const [item] = result.parent.splice(index, 1);
  result.parent.splice(destination, 0, item);
  return true;
}

function moveEntity(draft: PortfolioDraft, collection: "projects" | "posts", id: string, offset: -1 | 1) {
  if (collection === "projects") {
    const index = draft.projects.findIndex((row) => row.id === id);
    const destination = index + offset;
    if (index < 0 || destination < 0 || destination >= draft.projects.length) return false;
    const [item] = draft.projects.splice(index, 1);
    draft.projects.splice(destination, 0, item);
    draft.projects.forEach((project, sortOrder) => { project.sortOrder = sortOrder; });
    return true;
  }
  const index = draft.posts.findIndex((row) => row.id === id);
  const destination = index + offset;
  if (index < 0 || destination < 0 || destination >= draft.posts.length) return false;
  const [item] = draft.posts.splice(index, 1);
  draft.posts.splice(destination, 0, item);
  return true;
}
