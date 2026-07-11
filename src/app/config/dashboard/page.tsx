import Link from "next/link";
import { deleteGuestbookAction, moderateGuestbookAction, restoreRevisionAction } from "@/app/config/actions";
import { ConfigHeader } from "@/components/config/config-header";
import { ProjectReorder } from "@/components/config/project-reorder";
import { SettingsForm } from "@/components/config/settings-form";
import { VisualEditor } from "@/components/config/visual-editor";
import { getAdminPortfolioDraft } from "@/lib/admin-content";
import { requireAdmin } from "@/lib/auth";
import { getGuestbookEntries, getRevisions } from "@/lib/content";
import { databaseConfigured } from "@/lib/db";

export default async function ConfigDashboardPage() {
  await requireAdmin();
  const [content, revisions, guestbook] = await Promise.all([
    getAdminPortfolioDraft(),
    getRevisions(8),
    getGuestbookEntries({ includePending: true, limit: 40 }),
  ]);
  const configured = databaseConfigured();

  return (
    <main className="config-page">
      <div className="config-shell">
        <ConfigHeader />
        {!content.ok ? <div className="config-panel config-database-notice"><h2>Admin content unavailable</h2><p>{content.error}</p><p>The public site may still use bundled fallback content, but fallback records are never exposed as editable CMS records.</p></div> : null}

        {content.ok ? <VisualEditor key={content.draft.settings.updatedAt || "initial"} initialDraft={content.draft} configured={configured} /> : null}

        {content.ok ? <div className="config-management-grid">
          <details className="config-management-section" id="advanced-content">
            <summary><span><small>Advanced content</small>All site settings</span><span aria-hidden="true">＋</span></summary>
            <div className="config-management-body"><SettingsForm settings={content.draft.settings} /></div>
          </details>

          <details className="config-management-section" id="project-management">
            <summary><span><small>Projects</small>Case studies & homepage order</span><span aria-hidden="true">＋</span></summary>
            <div className="config-management-body">
              <div className="config-actions config-management-heading"><p>Edit all project fields, media, publication state, or drag to change the homepage order.</p><Link className="config-button secondary" href="/config/projects/new">Add project</Link></div>
              <ProjectReorder projects={content.draft.projects} enabled={configured} />
            </div>
          </details>

          <details className="config-management-section" id="note-management">
            <summary><span><small>Notes</small>Writing & drafts</span><span aria-hidden="true">＋</span></summary>
            <div className="config-management-body">
              <div className="config-actions config-management-heading"><p>Manage Markdown/MDX, covers, categories, tags, dates, reading time, drafts, and publication.</p><Link className="config-button secondary" href="/config/notes/new">Add note</Link></div>
              <div className="config-list">
                {content.draft.posts.map((post) => <div className="config-list-row" key={post.id}><div><h3>{post.title}</h3><p>{post.published ? "Published" : "Draft"} · {post.date}</p></div><Link className="config-button secondary" href={`/config/notes/${post.id}`}>Edit</Link></div>)}
              </div>
            </div>
          </details>

          <details className="config-management-section" id="guestbook-management">
            <summary><span><small>Guestbook</small>Moderation queue · {guestbook.filter((entry) => entry.status === "pending").length} pending</span><span aria-hidden="true">＋</span></summary>
            <div className="config-management-body">
              <p className="config-help">Approve only entries you are comfortable publishing. Rejected entries remain private until deleted or restored.</p>
              <div className="config-guestbook-list">
                {guestbook.length ? guestbook.map((entry) => (
                  <article className={`config-guestbook-entry is-${entry.status}`} key={entry.id}>
                    <div className="config-guestbook-meta"><strong>{entry.name}</strong><span>{entry.status} · {new Date(entry.createdAt).toLocaleString()}</span></div>
                    <p>{entry.message}</p>
                    {entry.website ? <a href={entry.website} target="_blank" rel="noreferrer">{entry.website} ↗</a> : null}
                    <div className="config-actions">
                      <form action={moderateGuestbookAction}><input type="hidden" name="id" value={entry.id} /><input type="hidden" name="status" value="approved" /><button className="config-button secondary" type="submit">Approve</button></form>
                      <form action={moderateGuestbookAction}><input type="hidden" name="id" value={entry.id} /><input type="hidden" name="status" value="rejected" /><button className="config-button secondary" type="submit">Reject</button></form>
                      <form action={deleteGuestbookAction}><input type="hidden" name="id" value={entry.id} /><button className="config-button danger" type="submit">Delete</button></form>
                    </div>
                  </article>
                )) : <p className="config-help">No guestbook entries yet.</p>}
              </div>
            </div>
          </details>

          <details className="config-management-section" id="revision-management">
            <summary><span><small>Safety</small>Recent revisions</span><span aria-hidden="true">＋</span></summary>
            <div className="config-management-body">
              <p className="config-help">A snapshot is created before each visual save, update, or deletion.</p>
              <div className="config-list">
                {revisions.length ? revisions.map((revision) => <div className="config-list-row" key={revision.id}><div><h3>{revision.entityType}</h3><p>{new Date(revision.createdAt).toLocaleString()} · {revision.entityId}</p></div><form action={restoreRevisionAction}><input type="hidden" name="revisionId" value={revision.id} /><button className="config-button secondary" type="submit">Restore</button></form></div>) : <p className="config-help config-empty-management">No revision snapshots yet.</p>}
              </div>
            </div>
          </details>
        </div> : null}
      </div>
    </main>
  );
}
