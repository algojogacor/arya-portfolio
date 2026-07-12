import Link from "next/link";
import { collectionRowKey } from "@/components/config/visual-editor-model";
import { Reveal } from "@/components/editorial/reveal";
import type { PortfolioPost, SiteSettingsData } from "@/lib/portfolio-data";

export function LabSection({ settings, posts }: { settings: SiteSettingsData; posts: PortfolioPost[] }) {
  return (
    <section id="notes" className="section section-lab">
      <div className="shell">
        <Reveal className="section-heading-grid">
          <p className="section-index" data-editor-entity="settings" data-editor-field="labSectionEyebrow">{settings.labSectionEyebrow}</p>
          <div>
            <h2 data-editor-entity="settings" data-editor-field="labSectionTitle">{settings.labSectionTitle}</h2>
            <p data-editor-entity="settings" data-editor-field="labSectionDescription">{settings.labSectionDescription}</p>
          </div>
        </Reveal>

        <Reveal className="building-grid" delay={0.03}>
          {settings.currentBuilding.map((item, index) => (
            <article key={collectionRowKey("current-building", index)} className="building-card">
              <div className="building-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="building-status"><span aria-hidden="true" /><span data-editor-entity="settings" data-editor-field={`currentBuilding.${index}.status`}>{item.status}</span></div>
              <h3 data-editor-entity="settings" data-editor-field={`currentBuilding.${index}.name`}>{item.name}</h3>
              <p data-editor-entity="settings" data-editor-field={`currentBuilding.${index}.description`}>{item.description}</p>
              <ul className="stack-list">{item.tech.map((tech, techIndex) => <li key={collectionRowKey(`current-building-tech-${index}`, techIndex)} data-editor-entity="settings" data-editor-field={`currentBuilding.${index}.tech.${techIndex}`}>{tech}</li>)}</ul>
            </article>
          ))}
        </Reveal>

        <div className="now-grid">
          <Reveal className="now-panel" delay={0.04}>
            <div className="now-panel-heading"><p className="section-index">Current focus</p><span>Updated <span data-editor-entity="settings" data-editor-field="nowLastUpdated">{settings.nowLastUpdated}</span></span></div>
            <div className="now-list">{settings.nowFocus.map((item, index) => <article key={collectionRowKey("now-focus", index)}><h3 data-editor-entity="settings" data-editor-field={`nowFocus.${index}.label`}>{item.label}</h3><p data-editor-entity="settings" data-editor-field={`nowFocus.${index}.detail`}>{item.detail}</p></article>)}</div>
          </Reveal>
          <Reveal className="now-panel now-panel-vibe" delay={0.08}>
            <div className="now-panel-heading"><p className="section-index">Current context</p><span data-editor-entity="settings" data-editor-field="timezone">{settings.timezone}</span></div>
            <div className="now-list">{settings.nowVibe.map((item, index) => <article key={collectionRowKey("now-vibe", index)}><h3 data-editor-entity="settings" data-editor-field={`nowVibe.${index}.label`}>{item.label}</h3><p data-editor-entity="settings" data-editor-field={`nowVibe.${index}.detail`}>{item.detail}</p></article>)}</div>
          </Reveal>
        </div>

        <Reveal className="tools-section" delay={0.04}>
          <div className="subsection-heading"><p className="section-index">Uses</p><h3>Working environment</h3></div>
          <div className="tools-grid">
            {settings.toolCategories.map((category, index) => (
              <details key={collectionRowKey("tool-category", index)} className="tool-category" open={index < 2}>
                <summary><span data-editor-entity="settings" data-editor-field={`toolCategories.${index}.title`}>{category.title}</span><span>{String(category.tools.length).padStart(2, "0")}</span></summary>
                <div className="tool-list">{category.tools.map((tool, toolIndex) => <div key={collectionRowKey(`tool-${index}`, toolIndex)} className="tool-row"><strong data-editor-entity="settings" data-editor-field={`toolCategories.${index}.tools.${toolIndex}.name`}>{tool.name}</strong><span data-editor-entity="settings" data-editor-field={`toolCategories.${index}.tools.${toolIndex}.detail`}>{tool.detail}</span></div>)}</div>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal className="notes-chapter" delay={0.04}>
          <div className="subsection-heading notes-heading"><div><p className="section-index">Writing</p><h3>Notes from building</h3></div><Link className="text-link" href="/writing">Browse all writing ↗</Link></div>
          <div className="notes-list">
            {posts.slice(0, 6).map((post) => (
              <Link href={`/notes/${post.slug}`} className="note-row" key={post.id}>
                <span className="note-date" data-editor-entity="post" data-editor-id={post.id} data-editor-field="date">{post.date.replaceAll("-", ".")}</span>
                <span className="note-title" data-editor-entity="post" data-editor-id={post.id} data-editor-field="title">{post.title}</span>
                <span className="note-category"><span data-editor-entity="post" data-editor-id={post.id} data-editor-field="category">{post.category}</span> · <span data-editor-entity="post" data-editor-id={post.id} data-editor-field="readingTime">{post.readingTime}</span></span>
                <span className="note-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
