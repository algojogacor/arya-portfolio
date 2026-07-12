"use client";

import Link from "next/link";
import { useActionState, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { saveVisualEditorAction, type VisualSaveState } from "@/app/config/actions";
import { MediaUploader } from "@/components/config/media-uploader";
import { ADMIN_WORKSPACES, signalIndexFromPath, type AdminWorkspaceId } from "@/components/config/visual-editor-model";
import { appendDraftItem, createHistory, editorHistoryReducer, getDraftValue, moveDraftItem, removeDraftItem, updateDraftField } from "@/lib/editor/draft-model";
import type { EditorPreviewMessage, EditorTarget, PortfolioDraft, PreviewPage } from "@/lib/editor/types";
import type { PortfolioPost, PortfolioProject, PortfolioSignal } from "@/lib/portfolio-data";

type Device = "desktop" | "tablet" | "mobile";
type LocalStatus = "saved" | "unsaved" | "local" | "restored";

const deviceLabels: Record<Device, string> = { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" };
const LOCAL_DRAFT_KEY = "sakura-portfolio-editor-draft-v2";
const initialVisualSaveState: VisualSaveState = { status: "idle", message: "" };
const collectionPresets = [
  { path: "skills", label: "Skill", value: "New skill" },
  { path: "experience", label: "Experience", value: { role: "New role", organization: "Organization", period: "Period" } },
  { path: "signals", label: "Signal", value: { value: "00", label: "New signal", detail: "Describe this signal." } },
  { path: "achievements", label: "Achievement", value: { title: "New achievement", event: "", organizer: "", result: "Result", date: "", description: "", certificateUrl: null, imageUrl: null } },
  { path: "milestones", label: "Milestone", value: { period: "Year", title: "New milestone", description: "", tags: [] } },
  { path: "education", label: "Education", value: { year: "Year", title: "Institution", subtitle: "Program", description: "", current: false } },
  { path: "languages", label: "Language", value: { name: "Language", level: "Level" } },
  { path: "skillCategories", label: "Skill category", value: { title: "New category", skills: [] } },
  { path: "currentBuilding", label: "Current build", value: { name: "New project", description: "", status: "Draft", tech: [] } },
  { path: "nowFocus", label: "Focus item", value: { label: "New focus", detail: "" } },
  { path: "nowVibe", label: "Context item", value: { label: "New context", detail: "" } },
  { path: "toolCategories", label: "Tool category", value: { title: "New tool category", tools: [] } },
  { path: "testimonials", label: "Feedback", value: { quote: "", author: "Author", role: "Role", visible: false } },
] as const;

export function VisualEditor({ initialDraft, configured }: { initialDraft: PortfolioDraft; configured: boolean }) {
  const router = useRouter();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [baseline] = useState(initialDraft);
  const [history, dispatch] = useReducer(editorHistoryReducer, initialDraft, createHistory);
  const [saveState, saveAction, saving] = useActionState(saveVisualEditorAction, initialVisualSaveState);
  const [device, setDevice] = useState<Device>("desktop");
  const [page, setPage] = useState<PreviewPage>({ type: "home" });
  const [workspace, setWorkspace] = useState<AdminWorkspaceId>("settings");
  const [selected, setSelected] = useState<EditorTarget | null>({ entity: "settings", path: "heroTitle" });
  const [previewReady, setPreviewReady] = useState(false);
  const [localStatus, setLocalStatus] = useState<LocalStatus>("saved");

  const draft = history.present;
  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(baseline), [baseline, draft]);
  const pageOptions = useMemo(() => [
    { key: "home", label: "Homepage", page: { type: "home" } as PreviewPage },
    { key: "work", label: "Work archive", page: { type: "work" } as PreviewPage },
    ...draft.projects.map((project) => ({ key: `project:${project.id}`, label: `${project.published ? "Project" : "Draft project"} · ${project.title}`, page: { type: "project", id: project.id } as PreviewPage })),
    { key: "writing", label: "Writing archive", page: { type: "writing" } as PreviewPage },
    ...draft.posts.map((post) => ({ key: `post:${post.id}`, label: `${post.published ? "Note" : "Draft note"} · ${post.title}`, page: { type: "post", id: post.id } as PreviewPage })),
  ], [draft.projects, draft.posts]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_DRAFT_KEY);
      if (!stored) return;
      const parsed = JSON.parse(stored) as { baseline: string; draft: PortfolioDraft };
      if (parsed.baseline === baselineVersion(initialDraft) && parsed.draft) {
        window.setTimeout(() => {
          dispatch({ type: "reset", draft: parsed.draft });
          setLocalStatus("restored");
        }, 0);
      }
    } catch {
      localStorage.removeItem(LOCAL_DRAFT_KEY);
    }
  }, [initialDraft]);

  useEffect(() => {
    if (saveState.status !== "saved") return;
    localStorage.removeItem(LOCAL_DRAFT_KEY);
    router.refresh();
  }, [router, saveState.status]);

  useEffect(() => {
    if (!dirty) {
      localStorage.removeItem(LOCAL_DRAFT_KEY);
      return;
    }
    const timer = window.setTimeout(() => {
      localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify({ baseline: baselineVersion(baseline), draft }));
      setLocalStatus("local");
    }, 350);
    return () => window.clearTimeout(timer);
  }, [baseline, dirty, draft]);

  useEffect(() => {
    function warn(event: BeforeUnloadEvent) {
      if (!dirty) return;
      event.preventDefault();
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    function receive(event: MessageEvent<EditorPreviewMessage>) {
      if (event.origin !== window.location.origin || event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type === "portfolio-editor:ready") setPreviewReady(true);
      if (event.data?.type === "portfolio-editor:select") setSelected(event.data.target);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  useEffect(() => {
    if (!previewReady) return;
    frameRef.current?.contentWindow?.postMessage({ type: "portfolio-editor:draft", draft, page, selected } satisfies EditorPreviewMessage, window.location.origin);
  }, [draft, page, previewReady, selected]);

  useEffect(() => {
    function shortcuts(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey)) return;
      if (event.key.toLowerCase() === "s") {
        event.preventDefault();
        if (dirty && configured) document.getElementById("visual-save-button")?.click();
      } else if (event.key.toLowerCase() === "z" && event.shiftKey) {
        event.preventDefault(); dispatch({ type: "redo" });
      } else if (event.key.toLowerCase() === "z") {
        event.preventDefault(); dispatch({ type: "undo" });
      }
    }
    window.addEventListener("keydown", shortcuts);
    return () => window.removeEventListener("keydown", shortcuts);
  }, [configured, dirty]);

  function commit(next: PortfolioDraft, label: string) {
    setLocalStatus("unsaved");
    dispatch({ type: "commit", draft: next, label });
  }

  function updateSelected(value: unknown) {
    if (!selected) return;
    updateTarget(selected, value);
  }

  function updateTarget(target: EditorTarget, value: unknown) {
    commit(updateDraftField(draft, target, value), `Edit ${target.path}`);
  }

  function addProject() {
    const id = crypto.randomUUID();
    const project: PortfolioProject = { id, slug: `untitled-project-${id.slice(0, 8)}`, title: "Untitled project", indexLabel: String(draft.projects.length + 1).padStart(2, "0"), summary: "", context: "", problem: "", constraints: "", architecture: "", decisions: "", outcome: "", learnings: "", role: "", year: "", status: "Draft", stack: [], features: [], metrics: [], media: [], repositoryUrl: null, liveUrl: null, coverUrl: null, featured: false, published: false, sortOrder: draft.projects.length };
    commit({ ...draft, projects: [...draft.projects, project] }, "Create project draft");
    setWorkspace("projects"); setPage({ type: "project", id }); setSelected({ entity: "project", entityId: id, path: "title" });
  }

  function addPost() {
    const id = crypto.randomUUID();
    const post: PortfolioPost = { id, slug: `untitled-note-${id.slice(0, 8)}`, title: "Untitled note", excerpt: "", content: "", date: new Date().toISOString().slice(0, 10), readingTime: "5 min", category: "Draft", tags: [], coverUrl: null, published: false };
    commit({ ...draft, posts: [post, ...draft.posts] }, "Create note draft");
    setWorkspace("notes"); setPage({ type: "post", id }); setSelected({ entity: "post", entityId: id, path: "title" });
  }

  function duplicateEntity(target: EditorTarget) {
    const id = crypto.randomUUID();
    if (target.entity === "project") {
      const source = draft.projects.find((item) => item.id === target.entityId); if (!source) return;
      const copy = { ...structuredClone(source), id, slug: `${source.slug}-copy-${id.slice(0, 6)}`, title: `${source.title} copy`, featured: false, published: false, sortOrder: draft.projects.length, updatedAt: undefined };
      commit({ ...draft, projects: [...draft.projects, copy] }, "Duplicate project"); setPage({ type: "project", id }); setSelected({ entity: "project", entityId: id, path: "title" });
    } else if (target.entity === "post") {
      const source = draft.posts.find((item) => item.id === target.entityId); if (!source) return;
      const copy = { ...structuredClone(source), id, slug: `${source.slug}-copy-${id.slice(0, 6)}`, title: `${source.title} copy`, published: false, updatedAt: undefined };
      commit({ ...draft, posts: [copy, ...draft.posts] }, "Duplicate note"); setPage({ type: "post", id }); setSelected({ entity: "post", entityId: id, path: "title" });
    }
  }

  function deleteEntity(target: EditorTarget) {
    if (!window.confirm(`Delete this ${target.entity} from the draft? The cloud is unchanged until Save.`)) return;
    commit(removeDraftItem(draft, { ...target, path: "" }), `Delete ${target.entity}`);
    setPage({ type: "home" }); setSelected(null);
  }

  function resetAll() {
    if (!window.confirm("Discard every unsaved editor change?")) return;
    dispatch({ type: "reset", draft: baseline });
    setSelected({ entity: "settings", path: "heroTitle" });
    localStorage.removeItem(LOCAL_DRAFT_KEY);
  }

  function choosePage(key: string) {
    const option = pageOptions.find((item) => item.key === key);
    if (option) setPage(option.page);
  }

  return (
    <section className="visual-editor" aria-labelledby="visual-editor-title">
      <header className="visual-editor-toolbar">
        <div><p className="section-index">React draft editor</p><h2 id="visual-editor-title">Edit with a live, state-driven preview</h2></div>
        <div className="visual-editor-toolbar-actions">
          <label className="visual-editor-select">Page
            <select value={pageKey(page)} onChange={(event) => choosePage(event.target.value)}>{pageOptions.map((option) => <option value={option.key} key={option.key}>{option.label}</option>)}</select>
          </label>
          <div className="visual-device-switcher" aria-label="Preview size">{(Object.keys(deviceLabels) as Device[]).map((value) => <button type="button" className={device === value ? "is-active" : ""} onClick={() => setDevice(value)} key={value}>{deviceLabels[value]}</button>)}</div>
          <button className="config-button secondary" type="button" onClick={() => dispatch({ type: "undo" })} disabled={!history.past.length}>Undo</button>
          <button className="config-button secondary" type="button" onClick={() => dispatch({ type: "redo" })} disabled={!history.future.length}>Redo</button>
          <button className="config-button secondary" type="button" onClick={resetAll} disabled={!dirty}>Reset all</button>
          <form action={saveAction}>
            <input type="hidden" name="draft" value={JSON.stringify(draft)} />
            <input type="hidden" name="baseline" value={JSON.stringify(baselineManifest(baseline))} />
            <button id="visual-save-button" className="config-button" type="submit" disabled={!configured || !dirty || saving}>{saving ? "Saving…" : "Save changes"}</button>
          </form>
        </div>
      </header>

      <div className={`visual-editor-local-status is-${saveState.status}`} role="status"><span className={dirty ? "is-dirty" : ""} />{saving ? "Saving to cloud…" : saveState.status !== "idle" ? saveState.message : dirty ? statusLabel(localStatus) : "Cloud state loaded"}{saveState.requestId ? <small>Request {saveState.requestId}</small> : null}</div>
      {saveState.errors?.length ? <div className="visual-save-errors"><strong>Fix these fields:</strong><ul>{saveState.errors.slice(0, 12).map((error) => <li key={`${error.path}-${error.message}`}><code>{error.path || "payload"}</code> {error.message}</li>)}</ul></div> : null}

      <div className="visual-editor-body">
        <aside className="visual-editor-sidebar" aria-label="Editor navigator">
          <nav>{ADMIN_WORKSPACES.map((item) => <button type="button" className={workspace === item.id ? "is-active" : ""} onClick={() => setWorkspace(item.id)} key={item.id}><span>{item.label}</span><span aria-hidden="true">↘</span></button>)}</nav>
          {workspace === "settings" ? <CollectionNavigator draft={draft} onAdd={(path, value) => commit(appendDraftItem(draft, { entity: "settings", path }, structuredClone(value)), `Add ${path} item`)} /> : null}
          {workspace === "projects" ? <EntityNavigator title="Projects" rows={draft.projects} onAdd={addProject} onSelect={(id) => { setPage({ type: "project", id }); setSelected({ entity: "project", entityId: id, path: "title" }); }} /> : null}
          {workspace === "notes" ? <EntityNavigator title="Notes" rows={draft.posts} onAdd={addPost} onSelect={(id) => { setPage({ type: "post", id }); setSelected({ entity: "post", entityId: id, path: "title" }); }} /> : null}
          <div className="visual-editor-context"><strong>Draft workflow</strong><p>Click an outlined element in the preview, then edit it in the inspector. Every change re-renders the real React component immediately.</p><Link href="#advanced-content">Advanced management ↓</Link></div>
        </aside>

        <div className={`visual-editor-stage is-${device}`}>
          <div className="visual-editor-frame-shell"><div className="visual-editor-browser-bar"><span /><span /><span /><p>Secure draft preview</p></div><iframe ref={frameRef} title={`${deviceLabels[device]} draft preview`} src="/config/preview" onLoad={() => setPreviewReady(true)} /></div>
        </div>

        <PropertyInspector
          draft={draft}
          baseline={baseline}
          selected={selected}
          onChange={updateSelected}
          onChangeTarget={updateTarget}
          onRevert={() => selected && updateSelected(getDraftValue(baseline, selected))}
          onDeleteTarget={(target) => commit(removeDraftItem(draft, target), `Delete ${target.path || target.entity}`)}
          onMoveTarget={(target, offset) => commit(moveDraftItem(draft, target, offset), `Move ${target.path || target.entity}`)}
          onDeleteEntity={deleteEntity}
          onDuplicateEntity={duplicateEntity}
          onUpload={(url) => updateSelected(url)}
        />
      </div>
    </section>
  );
}

function PropertyInspector({ draft, baseline, selected, onChange, onChangeTarget, onRevert, onDeleteTarget, onMoveTarget, onDeleteEntity, onDuplicateEntity, onUpload }: { draft: PortfolioDraft; baseline: PortfolioDraft; selected: EditorTarget | null; onChange: (value: unknown) => void; onChangeTarget: (target: EditorTarget, value: unknown) => void; onRevert: () => void; onDeleteTarget: (target: EditorTarget) => void; onMoveTarget: (target: EditorTarget, offset: -1 | 1) => void; onDeleteEntity: (target: EditorTarget) => void; onDuplicateEntity: (target: EditorTarget) => void; onUpload: (url: string) => void }) {
  const value = selected ? getDraftValue(draft, selected) : undefined;
  const baselineValue = selected ? getDraftValue(baseline, selected) : undefined;
  const changed = JSON.stringify(value) !== JSON.stringify(baselineValue);
  const itemTarget = selected ? collectionItemTarget(selected) : null;
  const field = selected?.path || "";
  const selectedSignalIndex = selected?.entity === "settings" ? signalIndexFromPath(field) : null;
  const isImage = /(?:imageUrl|coverUrl|heroArtworkUrl|profileImageUrl)$/i.test(field);
  const isLong = typeof value === "string" && (value.length > 90 || /(?:Body|summary|description|statement|context|problem|constraints|architecture|decisions|outcome|learnings|excerpt)$/i.test(field));

  return <aside className="visual-property-inspector" aria-label="Property inspector">
    <div className="visual-inspector-heading"><p className="section-index">Property inspector</p><h3>{selected ? humanize(field) : "Select an element"}</h3>{selected ? <p>{selected.entity}{selected.entityId ? ` · ${selected.entityId}` : ""}</p> : null}</div>
    {!selected ? <p className="config-help">Click an outlined text or image inside the preview.</p> : null}
    {selected && typeof value === "boolean" ? <label className="config-check"><input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} /><span>{value ? "Visible / published" : "Hidden / draft"}</span></label> : null}
    {selected && typeof value === "number" ? <div className="config-field"><label htmlFor="visual-field-number">Value</label><input id="visual-field-number" type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} /></div> : null}
    {selected && typeof value === "string" ? <div className="config-field"><label htmlFor="visual-field-value">{isImage ? "Image URL" : "Content"}</label>{isLong ? <textarea id="visual-field-value" rows={8} value={value} onChange={(event) => onChange(event.target.value)} /> : <input id="visual-field-value" type={field === "email" ? "email" : field.toLowerCase().includes("url") ? "url" : "text"} value={value} onChange={(event) => onChange(event.target.value)} />}</div> : null}
    {selected && isImage ? <MediaUploader onUploaded={onUpload} defaultFolder={selected.entity === "post" ? "notes" : selected.entity === "project" ? "projects" : "profile"} /> : null}
    {selected && Array.isArray(value) ? <p className="config-help">This collection contains {value.length} items. Select an item in the preview or use advanced management.</p> : null}
    {selectedSignalIndex !== null ? <SelectedSignalInspector signals={draft.settings.signals} index={selectedSignalIndex} onChange={(signals) => onChangeTarget({ entity: "settings", path: "signals" }, signals)} /> : null}
    {selected?.entity === "settings" ? <SettingsEntityInspector draft={draft} onChange={onChangeTarget} /> : null}
    {selected?.entity === "project" ? <ProjectEntityInspector draft={draft} target={selected} onChange={onChangeTarget} /> : null}
    {selected?.entity === "post" ? <PostEntityInspector draft={draft} target={selected} onChange={onChangeTarget} /> : null}
    {selected ? <div className="visual-inspector-actions">
      <button className="config-button secondary" type="button" onClick={onRevert} disabled={!changed}>Revert field</button>
      {itemTarget ? <><button className="config-button secondary" type="button" onClick={() => onMoveTarget(itemTarget, -1)}>Move item up</button><button className="config-button secondary" type="button" onClick={() => onMoveTarget(itemTarget, 1)}>Move item down</button><button className="config-button danger" type="button" onClick={() => window.confirm("Delete this draft item?") && onDeleteTarget(itemTarget)}>Delete item</button></> : null}
      {selected.entity !== "settings" ? <><button className="config-button secondary" type="button" onClick={() => onDuplicateEntity(selected)}>Duplicate {selected.entity}</button><button className="config-button danger" type="button" onClick={() => onDeleteEntity(selected)}>Delete {selected.entity}</button></> : null}
      {selected.entity !== "settings" ? <><button className="config-button secondary" type="button" onClick={() => onMoveTarget({ ...selected, path: "" }, -1)}>Move entity up</button><button className="config-button secondary" type="button" onClick={() => onMoveTarget({ ...selected, path: "" }, 1)}>Move entity down</button></> : null}
    </div> : null}
  </aside>;
}

function SettingsEntityInspector({ draft, onChange }: { draft: PortfolioDraft; onChange: (target: EditorTarget, value: unknown) => void }) {
  const settings = draft.settings;
  const change = (path: string, value: unknown) => onChange({ entity: "settings", path }, value);
  return (
    <details className="visual-entity-inspector" open>
      <summary>Site, links & SEO</summary>
      <InspectorInput label="Full name" value={settings.name} onChange={(value) => change("name", value)} />
      <InspectorInput label="Email" value={settings.email} type="email" onChange={(value) => change("email", value)} />
      <InspectorInput label="Hero artwork URL" value={settings.heroArtworkUrl || ""} onChange={(value) => change("heroArtworkUrl", value || null)} />
      <InspectorInput label="Profile image URL" value={settings.profileImageUrl || ""} onChange={(value) => change("profileImageUrl", value || null)} />
      <SignalListEditor items={settings.signals} onChange={(signals) => change("signals", signals)} />
      <InspectorInput label="GitHub URL" value={settings.githubUrl || ""} onChange={(value) => change("githubUrl", value || null)} />
      <InspectorInput label="LinkedIn URL" value={settings.linkedinUrl || ""} onChange={(value) => change("linkedinUrl", value || null)} />
      <InspectorInput label="Instagram URL" value={settings.instagramUrl || ""} onChange={(value) => change("instagramUrl", value || null)} />
      <InspectorInput label="Resume URL" value={settings.resumeUrl || ""} onChange={(value) => change("resumeUrl", value || null)} />
      <InspectorInput label="Certificate bundle URL" value={settings.certificateBundleUrl || ""} onChange={(value) => change("certificateBundleUrl", value || null)} />
      <InspectorInput label="SEO title" value={settings.seoTitle} onChange={(value) => change("seoTitle", value)} />
      <InspectorTextarea label="SEO description" value={settings.seoDescription} onChange={(value) => change("seoDescription", value)} />
      <label className="config-check">
        <input type="checkbox" checked={settings.guestbookEnabled} onChange={(event) => change("guestbookEnabled", event.target.checked)} />
        <span>Guestbook visible</span>
      </label>
    </details>
  );
}

function ProjectEntityInspector({ draft, target, onChange }: { draft: PortfolioDraft; target: EditorTarget; onChange: (target: EditorTarget, value: unknown) => void }) {
  const project = draft.projects.find((item) => item.id === target.entityId);
  if (!project) return null;
  const change = (path: string, value: unknown) => onChange({ entity: "project", entityId: project.id, path }, value);
  return <div className="visual-entity-inspector"><p className="section-index">Project controls</p><InspectorInput label="Slug" value={project.slug} onChange={(value) => change("slug", value)} /><InspectorInput label="Status" value={project.status} onChange={(value) => change("status", value)} /><InspectorInput label="Cover URL" value={project.coverUrl || ""} onChange={(value) => change("coverUrl", value || null)} /><InspectorInput label="Repository URL" value={project.repositoryUrl || ""} onChange={(value) => change("repositoryUrl", value || null)} /><InspectorInput label="Live URL" value={project.liveUrl || ""} onChange={(value) => change("liveUrl", value || null)} /><label className="config-check"><input type="checkbox" checked={project.published} onChange={(event) => change("published", event.target.checked)} /><span>Published</span></label><label className="config-check"><input type="checkbox" checked={project.featured} onChange={(event) => change("featured", event.target.checked)} /><span>Featured on home</span></label><StringListEditor label="Stack" items={project.stack} onChange={(items) => change("stack", items)} /><StringListEditor label="Features" items={project.features} onChange={(items) => change("features", items)} /><PairListEditor label="Metrics" items={project.metrics} first="label" second="value" onChange={(items) => change("metrics", items)} /><MediaListEditor items={project.media} onChange={(items) => change("media", items)} /></div>;
}

function PostEntityInspector({ draft, target, onChange }: { draft: PortfolioDraft; target: EditorTarget; onChange: (target: EditorTarget, value: unknown) => void }) {
  const post = draft.posts.find((item) => item.id === target.entityId);
  if (!post) return null;
  const change = (path: string, value: unknown) => onChange({ entity: "post", entityId: post.id, path }, value);
  return <div className="visual-entity-inspector"><p className="section-index">Note controls</p><InspectorInput label="Slug" value={post.slug} onChange={(value) => change("slug", value)} /><InspectorInput label="Date" value={post.date} type="date" onChange={(value) => change("date", value)} /><InspectorInput label="Reading time" value={post.readingTime} onChange={(value) => change("readingTime", value)} /><InspectorInput label="Category" value={post.category} onChange={(value) => change("category", value)} /><InspectorInput label="Cover URL" value={post.coverUrl || ""} onChange={(value) => change("coverUrl", value || null)} /><InspectorTextarea label="Markdown content" value={post.content} rows={12} onChange={(value) => change("content", value)} /><StringListEditor label="Tags" items={post.tags} onChange={(items) => change("tags", items)} /><label className="config-check"><input type="checkbox" checked={post.published} onChange={(event) => change("published", event.target.checked)} /><span>Published</span></label></div>;
}

function InspectorInput({ label, value, type = "text", onChange }: { label: string; value: string; type?: string; onChange: (value: string) => void }) {
  const id = `inspector-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return <div className="config-field"><label htmlFor={id}>{label}</label><input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} /></div>;
}

function InspectorTextarea({ label, value, rows = 5, onChange }: { label: string; value: string; rows?: number; onChange: (value: string) => void }) {
  const id = `inspector-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return <div className="config-field"><label htmlFor={id}>{label}</label><textarea id={id} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} /></div>;
}

function StringListEditor({ label, items, onChange }: { label: string; items: string[]; onChange: (items: string[]) => void }) {
  return <details className="visual-array-editor"><summary>{label} <span>{items.length}</span></summary><div>{items.map((item, index) => <div className="visual-array-row" key={index}><input value={item} onChange={(event) => onChange(items.map((value, itemIndex) => itemIndex === index ? event.target.value : value))} /><button type="button" onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))} aria-label={`Delete ${label} item`}>×</button></div>)}<button className="config-button secondary" type="button" onClick={() => onChange([...items, `New ${label.toLowerCase()} item`])}>Add {label.toLowerCase()}</button></div></details>;
}

function PairListEditor({ label, items, first, second, onChange }: { label: string; items: { label: string; value: string }[]; first: "label"; second: "value"; onChange: (items: { label: string; value: string }[]) => void }) {
  return <details className="visual-array-editor"><summary>{label} <span>{items.length}</span></summary><div>{items.map((item, index) => <div className="visual-array-row is-pair" key={index}><input aria-label={`${label} ${first}`} value={item[first]} onChange={(event) => onChange(items.map((value, itemIndex) => itemIndex === index ? { ...value, [first]: event.target.value } : value))} /><input aria-label={`${label} ${second}`} value={item[second]} onChange={(event) => onChange(items.map((value, itemIndex) => itemIndex === index ? { ...value, [second]: event.target.value } : value))} /><button type="button" onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))} aria-label={`Delete ${label} item`}>×</button></div>)}<button className="config-button secondary" type="button" onClick={() => onChange([...items, { label: "New metric", value: "Value" }])}>Add metric</button></div></details>;
}

function SelectedSignalInspector({ signals, index, onChange }: { signals: PortfolioSignal[]; index: number; onChange: (items: PortfolioSignal[]) => void }) {
  const signal = signals[index];
  if (!signal) return null;

  function update(patch: Partial<PortfolioSignal>) {
    onChange(signals.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)));
  }

  return (
    <div className="visual-entity-inspector">
      <p className="section-index">Selected homepage signal</p>
      <InspectorInput label="Number / value" value={signal.value} onChange={(value) => update({ value })} />
      <InspectorInput label="Title / label" value={signal.label} onChange={(label) => update({ label })} />
      <InspectorTextarea label="Description" value={signal.detail} onChange={(detail) => update({ detail })} />
    </div>
  );
}

function SignalListEditor({ items, onChange }: { items: PortfolioSignal[]; onChange: (items: PortfolioSignal[]) => void }) {
  function update(index: number, patch: Partial<PortfolioSignal>) {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)));
  }

  return (
    <details className="visual-array-editor" open>
      <summary>Homepage signals <span>{items.length}</span></summary>
      <div>
        {items.map((item, index) => (
          <div className="visual-signal-row" key={index}>
            <input aria-label={`Signal ${index + 1} value`} value={item.value} onChange={(event) => update(index, { value: event.target.value })} />
            <input aria-label={`Signal ${index + 1} label`} value={item.label} onChange={(event) => update(index, { label: event.target.value })} />
            <textarea aria-label={`Signal ${index + 1} detail`} rows={3} value={item.detail} onChange={(event) => update(index, { detail: event.target.value })} />
            <button type="button" onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}>Delete signal</button>
          </div>
        ))}
        <button className="config-button secondary" type="button" onClick={() => onChange([...items, { value: "00", label: "New signal", detail: "Describe this signal." }])}>Add signal</button>
      </div>
    </details>
  );
}

function MediaListEditor({ items, onChange }: { items: { url: string; alt: string; caption?: string | null }[]; onChange: (items: { url: string; alt: string; caption?: string | null }[]) => void }) {
  return <details className="visual-array-editor"><summary>Gallery <span>{items.length}</span></summary><div>{items.map((item, index) => <div className="visual-media-row" key={index}><input aria-label="Media URL" value={item.url} onChange={(event) => onChange(items.map((value, itemIndex) => itemIndex === index ? { ...value, url: event.target.value } : value))} /><input aria-label="Media alt text" value={item.alt} onChange={(event) => onChange(items.map((value, itemIndex) => itemIndex === index ? { ...value, alt: event.target.value } : value))} /><input aria-label="Media caption" value={item.caption || ""} onChange={(event) => onChange(items.map((value, itemIndex) => itemIndex === index ? { ...value, caption: event.target.value || null } : value))} /><button type="button" onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}>Delete media</button></div>)}<button className="config-button secondary" type="button" onClick={() => onChange([...items, { url: "", alt: "Project media", caption: null }])}>Add media row</button></div></details>;
}

function EntityNavigator({ title, rows, onSelect, onAdd }: { title: string; rows: { id: string; title: string; published: boolean }[]; onSelect: (id: string) => void; onAdd: () => void }) {
  return <div className="visual-entity-list"><div className="visual-entity-list-heading"><p className="section-index">{title}</p><button type="button" onClick={onAdd}>Add</button></div>{rows.map((row) => <button type="button" onClick={() => onSelect(row.id)} key={row.id}><span>{row.title}</span><small>{row.published ? "Published" : "Draft"}</small></button>)}</div>;
}

function CollectionNavigator({ draft, onAdd }: { draft: PortfolioDraft; onAdd: (path: string, value: unknown) => void }) {
  return <div className="visual-collection-list"><p className="section-index">Add content</p>{collectionPresets.map((preset) => <button type="button" onClick={() => onAdd(preset.path, preset.value)} key={preset.path}><span>{preset.label}</span><small>{(getDraftValue(draft, { entity: "settings", path: preset.path }) as unknown[]).length}</small></button>)}</div>;
}

function baselineVersion(draft: PortfolioDraft) {
  return JSON.stringify({ settings: draft.settings.updatedAt || "", projects: draft.projects.map((item) => [item.id, item.updatedAt || ""]), posts: draft.posts.map((item) => [item.id, item.updatedAt || ""]) });
}

function baselineManifest(draft: PortfolioDraft) {
  return {
    settingsUpdatedAt: draft.settings.updatedAt || "",
    projects: draft.projects.map((item) => ({ id: item.id, updatedAt: item.updatedAt || "" })),
    posts: draft.posts.map((item) => ({ id: item.id, updatedAt: item.updatedAt || "" })),
  };
}

function pageKey(page: PreviewPage) {
  return page.type === "project" || page.type === "post" ? `${page.type}:${page.id}` : page.type;
}

function humanize(value: string) {
  return value.split(".").at(-1)?.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase()) || "Property";
}

function statusLabel(status: LocalStatus) {
  if (status === "unsaved") return "Unsaved changes";
  if (status === "local") return "Saved locally · cloud save pending";
  if (status === "restored") return "Recovered local unsaved session";
  return "Cloud state loaded";
}

function collectionItemTarget(target: EditorTarget): EditorTarget | null {
  const parts = target.path.split(".");
  let numericIndex = -1;
  parts.forEach((part, index) => { if (/^\d+$/.test(part)) numericIndex = index; });
  return numericIndex >= 0 ? { ...target, path: parts.slice(0, numericIndex + 1).join(".") } : null;
}
