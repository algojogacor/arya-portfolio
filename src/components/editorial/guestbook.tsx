import { GuestbookForm } from "@/components/editorial/guestbook-form";
import { Reveal } from "@/components/editorial/reveal";
import type { GuestbookEntry, SiteSettingsData } from "@/lib/portfolio-data";

function displayDate(value: string) {
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(value));
}

export function GuestbookSection({ settings, entries, available }: { settings: SiteSettingsData; entries: GuestbookEntry[]; available: boolean }) {
  if (!settings.guestbookEnabled) return null;

  return (
    <section id="guestbook" className="section section-guestbook">
      <div className="shell">
        <Reveal className="section-heading-grid">
          <p className="section-index">04 / 訪問記</p>
          <div>
            <h2 data-editor-entity="settings" data-editor-field="guestbookTitle">{settings.guestbookTitle}</h2>
            <p data-editor-entity="settings" data-editor-field="guestbookBody">{settings.guestbookBody}</p>
          </div>
        </Reveal>

        <div className="guestbook-layout">
          <Reveal className="guestbook-entries" delay={0.03}>
            <div className="guestbook-ledger-head">
              <span>Approved entries</span>
              <span>{String(entries.length).padStart(2, "0")}</span>
            </div>
            {entries.length ? (
              <div className="guestbook-list">
                {entries.slice(0, 8).map((entry, index) => (
                  <article className="guestbook-entry" key={entry.id}>
                    <span className="guestbook-entry-index">{String(index + 1).padStart(2, "0")}</span>
                    <blockquote>{entry.message}</blockquote>
                    <footer>
                      {entry.website ? <a href={entry.website} target="_blank" rel="noreferrer">{entry.name} ↗</a> : <strong>{entry.name}</strong>}
                      <span>{displayDate(entry.approvedAt || entry.createdAt)}</span>
                    </footer>
                  </article>
                ))}
              </div>
            ) : (
              <div className="guestbook-empty">
                <span aria-hidden="true">桜</span>
                <h3>The first approved entry will appear here.</h3>
                <p>Be the first visitor to leave a thoughtful trace.</p>
              </div>
            )}
          </Reveal>
          <Reveal className="guestbook-form-panel" delay={0.08}>
            <p className="section-index">Sign / 記す</p>
            <h3>A small note is enough.</h3>
            {available ? <GuestbookForm /> : <div className="guestbook-offline"><p>Guestbook submissions activate after Supabase is connected. The layout is ready, and approved entries will appear here automatically.</p><a href="/config">Open setup panel ↗</a></div>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
