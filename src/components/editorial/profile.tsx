import { Reveal } from "@/components/editorial/reveal";
import { collectionRowKey } from "@/components/config/visual-editor-model";
import type { SiteSettingsData } from "@/lib/portfolio-data";

export function ProfileSection({ settings }: { settings: SiteSettingsData }) {
  const visibleTestimonials = settings.testimonials.map((item, index) => ({ ...item, index })).filter((item) => item.visible);

  return (
    <section id="about" className="section section-profile">
      <div className="shell">
        <Reveal className="section-heading-grid section-heading-grid-profile">
          <p className="section-index" data-editor-entity="settings" data-editor-field="profileSectionEyebrow">{settings.profileSectionEyebrow}</p>
          <div>
            <h2 data-editor-entity="settings" data-editor-field="profileSectionTitle">{settings.profileSectionTitle}</h2>
            <p data-editor-entity="settings" data-editor-field="profileSectionDescription">{settings.profileSectionDescription}</p>
          </div>
        </Reveal>

        <div className="profile-grid">
          <Reveal className="profile-story" delay={0.03}>
            {settings.profileImageUrl ? <figure className="about-portrait profile-portrait" data-editor-entity="settings" data-editor-field="profileImageUrl"><img src={settings.profileImageUrl} alt={`${settings.name} portrait`} /></figure> : null}
            <p className="profile-kicker" data-editor-entity="settings" data-editor-field="profileKicker">{settings.profileKicker}</p>
            <h3 data-editor-entity="settings" data-editor-field="aboutTitle">{settings.aboutTitle}</h3>
            <p className="profile-lead" data-editor-entity="settings" data-editor-field="aboutBody">{settings.aboutBody}</p>
            <p className="availability" data-editor-entity="settings" data-editor-field="availability">{settings.availability}</p>
            <dl className="identity-ledger">
              <div><dt>Based in</dt><dd data-editor-entity="settings" data-editor-field="location">{settings.location}</dd></div>
              <div><dt>Timezone</dt><dd data-editor-entity="settings" data-editor-field="timezone">{settings.timezone}</dd></div>
              <div><dt>Languages</dt><dd>{settings.languages.map((item, index) => <span key={collectionRowKey("language-ledger", index)} data-editor-entity="settings" data-editor-field={`languages.${index}.name`}>{item.name}{index < settings.languages.length - 1 ? " · " : ""}</span>)}</dd></div>
            </dl>
          </Reveal>

          <Reveal className="profile-ledger" delay={0.08}>
            <div className="profile-panel">
              <h3>Current practice</h3>
              <ul className="plain-list">{settings.skills.map((skill, index) => <li key={skill} data-editor-entity="settings" data-editor-field={`skills.${index}`}>{skill}</li>)}</ul>
            </div>
            <div className="profile-panel">
              <h3>Experience</h3>
              <ul className="experience-list">
                {settings.experience.map((item, index) => <li key={collectionRowKey("experience", index)}><span data-editor-entity="settings" data-editor-field={`experience.${index}.role`}>{item.role}</span><span data-editor-entity="settings" data-editor-field={`experience.${index}.organization`}>{item.organization}</span><span data-editor-entity="settings" data-editor-field={`experience.${index}.period`}>{item.period}</span></li>)}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="profile-detail-grid">
          <Reveal className="profile-recognition" delay={0.04}>
            <div className="subsection-heading">
              <p className="section-index">Recognition</p>
              <h3>Competition results</h3>
              {settings.certificateBundleUrl ? <a className="text-link" href={settings.certificateBundleUrl} target="_blank" rel="noreferrer">Open certificate bundle ↗</a> : null}
            </div>
            <div className="recognition-list">
              {settings.achievements.map((achievement, index) => (
                <article key={collectionRowKey("achievement", index)} className="recognition-item">
                  {achievement.imageUrl ? (
                    <a className="recognition-evidence" href={achievement.certificateUrl || achievement.imageUrl} target="_blank" rel="noreferrer" aria-label={`Open evidence for ${achievement.title}`}>
                      <img src={achievement.imageUrl} alt={`Certificate evidence for ${achievement.title}`} />
                      <span>Evidence / 証明 ↗</span>
                    </a>
                  ) : null}
                  <div className="recognition-body">
                    <div className="recognition-meta"><span data-editor-entity="settings" data-editor-field={`achievements.${index}.result`}>{achievement.result}</span><span data-editor-entity="settings" data-editor-field={`achievements.${index}.date`}>{achievement.date}</span></div>
                    <h4 data-editor-entity="settings" data-editor-field={`achievements.${index}.title`}>{achievement.title}</h4>
                    <p className="recognition-event" data-editor-entity="settings" data-editor-field={`achievements.${index}.event`}>{achievement.event}</p>
                    <p className="recognition-organizer" data-editor-entity="settings" data-editor-field={`achievements.${index}.organizer`}>{achievement.organizer}</p>
                    <p className="recognition-description" data-editor-entity="settings" data-editor-field={`achievements.${index}.description`}>{achievement.description}</p>
                    {achievement.certificateUrl ? <a className="recognition-link" href={achievement.certificateUrl} target="_blank" rel="noreferrer">View full evidence ↗</a> : null}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal className="profile-journey" delay={0.1}>
            <div className="subsection-heading"><p className="section-index">Trajectory</p><h3>Selected milestones</h3></div>
            <div className="journey-list">
              {settings.milestones.map((milestone, index) => (
                <article key={collectionRowKey("milestone", index)} className="journey-item">
                  <div className="journey-period" data-editor-entity="settings" data-editor-field={`milestones.${index}.period`}>{milestone.period}</div>
                  <div className="journey-copy"><h4 data-editor-entity="settings" data-editor-field={`milestones.${index}.title`}>{milestone.title}</h4><p data-editor-entity="settings" data-editor-field={`milestones.${index}.description`}>{milestone.description}</p><ul className="stack-list journey-tags">{milestone.tags.map((tag, tagIndex) => <li key={tag} data-editor-entity="settings" data-editor-field={`milestones.${index}.tags.${tagIndex}`}>{tag}</li>)}</ul></div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="education-skills-grid" delay={0.05}>
          <div className="education-block">
            <div className="subsection-heading"><p className="section-index">Background</p><h3>Education & languages</h3></div>
            <div className="education-list">
              {settings.education.map((item, index) => <article key={collectionRowKey("education", index)} className="education-item"><div><span data-editor-entity="settings" data-editor-field={`education.${index}.year`}>{item.year}</span>{item.current ? <span className="current-marker" data-editor-entity="settings" data-editor-field={`education.${index}.current`}>Current</span> : null}</div><h4 data-editor-entity="settings" data-editor-field={`education.${index}.title`}>{item.title}</h4><p className="education-subtitle" data-editor-entity="settings" data-editor-field={`education.${index}.subtitle`}>{item.subtitle}</p><p data-editor-entity="settings" data-editor-field={`education.${index}.description`}>{item.description}</p></article>)}
            </div>
            <div className="language-list">{settings.languages.map((language, index) => <div key={collectionRowKey("language", index)}><span data-editor-entity="settings" data-editor-field={`languages.${index}.name`}>{language.name}</span><span data-editor-entity="settings" data-editor-field={`languages.${index}.level`}>{language.level}</span></div>)}</div>
          </div>
          <div className="skills-block">
            <div className="subsection-heading"><p className="section-index">Technical range</p><h3>Skills & tools</h3></div>
            <div className="skill-category-grid">
              {settings.skillCategories.map((category, categoryIndex) => <article key={collectionRowKey("skill-category", categoryIndex)} className="skill-category"><div className="skill-category-head"><h4 data-editor-entity="settings" data-editor-field={`skillCategories.${categoryIndex}.title`}>{category.title}</h4><span>{String(category.skills.length).padStart(2, "0")}</span></div><ul>{category.skills.map((skill, skillIndex) => <li key={collectionRowKey(`skill-${categoryIndex}`, skillIndex)} data-editor-entity="settings" data-editor-field={`skillCategories.${categoryIndex}.skills.${skillIndex}`}>{skill}</li>)}</ul></article>)}
            </div>
          </div>
        </Reveal>

        {visibleTestimonials.length ? (
          <Reveal className="feedback-section" delay={0.05}>
            <div className="subsection-heading"><p className="section-index">Feedback</p><h3>Notes from people around the work</h3></div>
            <div className="feedback-grid">{visibleTestimonials.map((item, visibleIndex) => <blockquote key={collectionRowKey("testimonial", visibleIndex)} className="feedback-card"><p data-editor-entity="settings" data-editor-field={`testimonials.${item.index}.quote`}>“{item.quote}”</p><footer><strong data-editor-entity="settings" data-editor-field={`testimonials.${item.index}.author`}>{item.author}</strong><span data-editor-entity="settings" data-editor-field={`testimonials.${item.index}.role`}>{item.role}</span></footer></blockquote>)}</div>
            <p className="feedback-note">Generalized community labels are preserved from the original portfolio. Use the visibility controls in /config to publish only feedback you can substantiate.</p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
