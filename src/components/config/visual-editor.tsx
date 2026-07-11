"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { saveVisualEditorAction } from "@/app/config/actions";
import { ADMIN_WORKSPACES, updateAtPath, type AdminWorkspaceId } from "@/components/config/visual-editor-model";
import type { PortfolioPost, PortfolioProject, SiteSettingsData } from "@/lib/portfolio-data";

type Device = "desktop" | "tablet" | "mobile";

const deviceLabels: Record<Device, string> = { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" };
export function VisualEditor({ settings, projects, posts, configured }: { settings: SiteSettingsData; projects: PortfolioProject[]; posts: PortfolioPost[]; configured: boolean }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const initial = useRef({ settings, projects, posts });
  const [settingsDraft, setSettingsDraft] = useState(settings);
  const [projectDrafts, setProjectDrafts] = useState(projects);
  const [postDrafts, setPostDrafts] = useState(posts);
  const [device, setDevice] = useState<Device>("desktop");
  const [route, setRoute] = useState("/");
  const [workspace, setWorkspace] = useState<AdminWorkspaceId>("settings");
  const [dirty, setDirty] = useState(false);
  const [ready, setReady] = useState(false);
  const [activeField, setActiveField] = useState("Click any outlined text to edit it directly.");
  const previewRoutes = [
    { value: "/", label: "Homepage" },
    { value: "/work", label: "Work archive" },
    ...projects.filter((project) => project.published).map((project) => ({ value: `/work/${project.slug}`, label: `Project · ${project.title}` })),
    { value: "/writing", label: "Writing archive" },
    ...posts.filter((post) => post.published).map((post) => ({ value: `/notes/${post.slug}`, label: `Note · ${post.title}` })),
  ];

  const applyFrameEditing = useCallback(() => {
    const frame = frameRef.current;
    const frameDocument = frame?.contentDocument;
    if (!frameDocument) return;

    frameDocument.getElementById("visual-editor-style")?.remove();
    const style = frameDocument.createElement("style");
    style.id = "visual-editor-style";
    style.textContent = `
      [data-editor-field] { outline: 1px dashed transparent; outline-offset: 5px; cursor: text !important; transition: outline-color .15s ease, background .15s ease; }
      [data-editor-field]:hover { outline-color: #a3435b; background: rgba(229,154,173,.12); }
      [data-editor-field]:focus { outline: 2px solid #a3435b; background: rgba(255,250,244,.94); box-shadow: 0 0 0 5px rgba(229,154,173,.18); }
      a[data-editor-field] { pointer-events: auto !important; }
    `;
    frameDocument.head.appendChild(style);

    frameDocument.querySelectorAll<HTMLElement>("[data-editor-field]").forEach((element) => {
      element.contentEditable = "plaintext-only";
      element.spellcheck = true;
      element.setAttribute("role", "textbox");
      element.setAttribute("aria-label", `Edit ${element.dataset.editorField || "content"}`);
      element.onclick = (event) => event.preventDefault();
      element.onfocus = () => setActiveField(`Editing ${element.dataset.editorField}`);
      element.oninput = () => {
        const field = element.dataset.editorField;
        const entity = element.dataset.editorEntity;
        const entityId = element.dataset.editorId;
        const value = element.innerText.replace(/\u00a0/g, " ");
        if (!field) return;
        if (entity === "settings") setSettingsDraft((current) => updateAtPath(current as unknown as Record<string, unknown>, field, value) as unknown as SiteSettingsData);
        if (entity === "project" && entityId) setProjectDrafts((current) => current.map((project) => project.id === entityId ? updateAtPath(project as unknown as Record<string, unknown>, field, value) as unknown as PortfolioProject : project));
        if (entity === "post" && entityId) setPostDrafts((current) => current.map((post) => post.id === entityId ? updateAtPath(post as unknown as Record<string, unknown>, field, value) as unknown as PortfolioPost : post));
        setDirty(true);
      };
      element.onpaste = (event) => {
        event.preventDefault();
        frameDocument.execCommand("insertText", false, event.clipboardData?.getData("text/plain") || "");
      };
    });

    frameDocument.querySelectorAll<HTMLAnchorElement>("a:not([data-editor-field])").forEach((link) => {
      link.onclick = (event) => {
        event.preventDefault();
        setActiveField("Links are disabled while editing. Use Preview website to test navigation.");
      };
    });

    frameDocument.onkeydown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        document.getElementById("visual-editor-form")?.querySelector<HTMLFormElement>("form");
        document.getElementById("visual-save-button")?.click();
      }
    };
    setReady(true);
  }, []);

  function reset() {
    setSettingsDraft(initial.current.settings);
    setProjectDrafts(initial.current.projects);
    setPostDrafts(initial.current.posts);
    setDirty(false);
    setReady(false);
    frameRef.current?.contentWindow?.location.reload();
  }

  function undo() {
    frameRef.current?.contentDocument?.execCommand("undo");
  }

  return (
    <section className="visual-editor" aria-labelledby="visual-editor-title">
      <header className="visual-editor-toolbar">
        <div>
          <p className="section-index">Live visual editor</p>
          <h2 id="visual-editor-title">Edit the real website</h2>
        </div>
        <div className="visual-editor-toolbar-actions">
          <label className="visual-editor-select">Page
            <select value={route} onChange={(event) => { setReady(false); setRoute(event.target.value); }}>
              {previewRoutes.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}
            </select>
          </label>
          <div className="visual-device-switcher" aria-label="Preview size">
            {(Object.keys(deviceLabels) as Device[]).map((value) => <button type="button" className={device === value ? "is-active" : ""} onClick={() => setDevice(value)} key={value}>{deviceLabels[value]}</button>)}
          </div>
          <button className="config-button secondary" type="button" onClick={undo}>Undo</button>
          <button className="config-button secondary" type="button" onClick={reset} disabled={!dirty}>Reset</button>
          <Link className="config-button secondary" href={route} target="_blank">Preview website ↗</Link>
          <form id="visual-editor-form" action={saveVisualEditorAction}>
            <input type="hidden" name="settings" value={JSON.stringify(settingsDraft)} />
            <input type="hidden" name="projects" value={JSON.stringify(projectDrafts)} />
            <input type="hidden" name="posts" value={JSON.stringify(postDrafts)} />
            <button id="visual-save-button" className="config-button" type="submit" disabled={!configured || !dirty}>Save changes</button>
          </form>
        </div>
      </header>

      {!configured ? <div className="visual-editor-notice">Database belum terhubung. Visual editor dapat dicoba, tetapi penyimpanan aktif setelah Supabase dikonfigurasi.</div> : null}

      <div className="visual-editor-body">
        <aside className="visual-editor-sidebar" aria-label="Editor tools">
          <p className="visual-editor-status"><span className={dirty ? "is-dirty" : ""} />{dirty ? "Unsaved changes" : "All changes saved"}</p>
          <p className="visual-editor-hint">{ready ? activeField : "Loading the website canvas…"}</p>
          <nav>
            {ADMIN_WORKSPACES.map((item) => (
              <button type="button" className={workspace === item.id ? "is-active" : ""} onClick={() => setWorkspace(item.id)} key={item.id}>
                <span>{item.label}</span>
                <span aria-hidden="true">↘</span>
              </button>
            ))}
          </nav>
          <div className="visual-editor-context">
            {workspace === "settings" ? <><strong>Inline content</strong><p>Outlined text can be edited on the canvas. Open Advanced content below for URLs, media, visibility, lists, SEO, and every structured field.</p><a href="#advanced-content">Open advanced content ↓</a></> : null}
            {workspace === "projects" ? <><strong>{projects.length} projects</strong><p>Edit featured titles and summaries on the homepage, reorder projects, or open their complete case-study editor.</p><a href="#project-management">Manage projects ↓</a></> : null}
            {workspace === "notes" ? <><strong>{posts.length} notes</strong><p>Homepage note titles are editable inline. Markdown, cover, tags, draft state, and dates remain in the full editor.</p><a href="#note-management">Manage notes ↓</a></> : null}
            {workspace === "guestbook" ? <><strong>Moderation</strong><p>Approve, reject, or delete visitor entries without exposing private pending messages on the canvas.</p><a href="#guestbook-management">Open moderation ↓</a></> : null}
            {workspace === "revisions" ? <><strong>Safety history</strong><p>A revision snapshot is created before visual saves and all other mutating admin operations.</p><a href="#revision-management">Open revisions ↓</a></> : null}
          </div>
        </aside>

        <div className={`visual-editor-stage is-${device}`}>
          <div className="visual-editor-frame-shell">
            <div className="visual-editor-browser-bar"><span /><span /><span /><p>aryarizky.dev{route}</p></div>
            <iframe ref={frameRef} title={`${deviceLabels[device]} website editor`} src={route} onLoad={applyFrameEditing} />
          </div>
        </div>
      </div>
    </section>
  );
}
