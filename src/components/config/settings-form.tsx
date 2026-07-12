import { saveSettingsAction } from "@/app/config/actions";
import { MediaUploader } from "@/components/config/media-uploader";
import type { SiteSettingsData } from "@/lib/portfolio-data";

export function SettingsForm({ settings }: { settings: SiteSettingsData }) {
  const experience = settings.experience.map((item) => `${item.role} | ${item.organization} | ${item.period}`).join("\n");
  const signals = settings.signals.map((item) => `${item.value} | ${item.label} | ${item.detail}`).join("\n");
  const achievements = settings.achievements.map((item) => [item.title, item.event, item.organizer, item.result, item.date, item.description, item.certificateUrl || "", item.imageUrl || ""].join(" | ")).join("\n");
  const milestones = settings.milestones.map((item) => `${item.period} | ${item.title} | ${item.description} | ${item.tags.join(", ")}`).join("\n");
  const education = settings.education.map((item) => `${item.year} | ${item.title} | ${item.subtitle} | ${item.description} | ${item.current ? "yes" : "no"}`).join("\n");
  const languages = settings.languages.map((item) => `${item.name} | ${item.level}`).join("\n");
  const skillCategories = settings.skillCategories.map((item) => `${item.title} | ${item.skills.join(", ")}`).join("\n");
  const currentBuilding = settings.currentBuilding.map((item) => `${item.name} | ${item.status} | ${item.description} | ${item.tech.join(", ")}`).join("\n");
  const nowFocus = settings.nowFocus.map((item) => `${item.label} | ${item.detail}`).join("\n");
  const nowVibe = settings.nowVibe.map((item) => `${item.label} | ${item.detail}`).join("\n");
  const tools = settings.toolCategories.flatMap((category) => category.tools.map((tool) => `${category.title} | ${tool.name} | ${tool.detail}`)).join("\n");
  const testimonials = settings.testimonials.map((item) => `${item.author} | ${item.role} | ${item.quote} | ${item.visible ? "yes" : "no"}`).join("\n");

  return (
    <form action={saveSettingsAction} className="config-form config-settings-form">
      <ConfigSection title="Identity & hero" open>
        <div className="config-two"><Field name="name" label="Full name" value={settings.name} /><Field name="heroTitle" label="Large hero title" value={settings.heroTitle} /></div>
        <Field name="heroEyebrow" label="Hero eyebrow" value={settings.heroEyebrow} />
        <Text name="heroStatement" label="Hero statement" value={settings.heroStatement} />
        <Text name="heroDescription" label="Hero supporting description" value={settings.heroDescription} />
        <Field name="heroArtworkUrl" label="Hero artwork URL" value={settings.heroArtworkUrl || ""} />
        <MediaUploader targetInputId="heroArtworkUrl" defaultFolder="profile" />
        <div className="config-two"><Field name="location" label="Location" value={settings.location} /><Field name="timezone" label="Timezone" value={settings.timezone} /></div>
        <Field name="email" label="Email" value={settings.email} type="email" />
      </ConfigSection>

      <ConfigSection title="About & profile">
        <Field name="profileImageUrl" label="Profile image URL" value={settings.profileImageUrl || ""} />
        <MediaUploader targetInputId="profileImageUrl" defaultFolder="profile" />
        <Field name="profileSectionEyebrow" label="Profile section eyebrow" value={settings.profileSectionEyebrow} />
        <Field name="profileSectionTitle" label="Profile section title" value={settings.profileSectionTitle} />
        <Text name="profileSectionDescription" label="Profile section description" value={settings.profileSectionDescription} />
        <Field name="profileKicker" label="Profile kicker" value={settings.profileKicker} />
        <Field name="aboutTitle" label="About heading" value={settings.aboutTitle} />
        <Text name="aboutBody" label="About body" value={settings.aboutBody} rows={7} />
        <Field name="availability" label="Availability line" value={settings.availability} />
        <Text name="skills" label="Current practice — one per line" value={settings.skills.join("\n")} rows={7} />
        <Text name="experience" label="Experience — role | organization | period" value={experience} rows={7} />
      </ConfigSection>

      <ConfigSection title="Homepage signals">
        <Text name="signals" label="One per line — value | label | detail" value={signals} rows={7} />
      </ConfigSection>

      <ConfigSection title="Achievements & certificates">
        <Text name="achievements" label="title | event | organizer | result | date | description | certificate URL | preview image URL" value={achievements} rows={10} />
        <Field name="certificateBundleUrl" label="All certificates URL" value={settings.certificateBundleUrl || ""} />
      </ConfigSection>

      <ConfigSection title="Journey, education & languages">
        <Text name="milestones" label="period | title | description | comma-separated tags" value={milestones} rows={10} />
        <Text name="education" label="year | institution | program | description | current yes/no" value={education} rows={7} />
        <Text name="languages" label="language | level" value={languages} rows={5} />
      </ConfigSection>

      <ConfigSection title="Skills & tools">
        <Text name="skillCategories" label="category | comma-separated skills" value={skillCategories} rows={10} />
        <Text name="toolCategories" label="category | tool | detail" value={tools} rows={12} />
      </ConfigSection>

      <ConfigSection title="Now & currently building">
        <Field name="labSectionEyebrow" label="Lab section eyebrow" value={settings.labSectionEyebrow} />
        <Field name="labSectionTitle" label="Lab section title" value={settings.labSectionTitle} />
        <Text name="labSectionDescription" label="Lab section description" value={settings.labSectionDescription} />
        <Field name="nowLastUpdated" label="Last updated label" value={settings.nowLastUpdated} />
        <Text name="currentBuilding" label="name | status | description | comma-separated tech" value={currentBuilding} rows={8} />
        <Text name="nowFocus" label="Current focus — label | detail" value={nowFocus} rows={7} />
        <Text name="nowVibe" label="Current vibe — label | detail" value={nowVibe} rows={7} />
      </ConfigSection>


      <ConfigSection title="Guestbook">
        <label className="config-check"><input name="guestbookEnabled" type="checkbox" defaultChecked={settings.guestbookEnabled} /><span>Enable public guestbook section</span></label>
        <Field name="guestbookTitle" label="Guestbook heading" value={settings.guestbookTitle} />
        <Text name="guestbookBody" label="Guestbook introduction" value={settings.guestbookBody} rows={4} />
        <p className="config-help">New entries arrive as pending and must be approved from the dashboard before appearing publicly.</p>
      </ConfigSection>

      <ConfigSection title="Project feedback">
        <Text name="testimonials" label="author | role | quote | visible yes/no" value={testimonials} rows={9} />
        <p className="config-help">Keep only feedback you can stand behind. Set the final field to “no” to retain it in config without publishing it.</p>
      </ConfigSection>

      <ConfigSection title="Links, contact & SEO">
        <div className="config-two"><Field name="githubUrl" label="GitHub URL" value={settings.githubUrl || ""} /><Field name="linkedinUrl" label="LinkedIn URL" value={settings.linkedinUrl || ""} /></div>
        <div className="config-two"><Field name="instagramUrl" label="Instagram URL" value={settings.instagramUrl || ""} /><Field name="resumeUrl" label="Resume URL" value={settings.resumeUrl || ""} /></div>
        <Field name="contactTitle" label="Contact heading" value={settings.contactTitle} />
        <Text name="contactBody" label="Contact body" value={settings.contactBody} />
        <Field name="seoTitle" label="SEO title" value={settings.seoTitle} />
        <Text name="seoDescription" label="SEO description" value={settings.seoDescription} />
      </ConfigSection>

      <div className="config-save-bar"><span>Changes become public after saving.</span><button className="config-button" type="submit">Save all settings</button></div>
    </form>
  );
}

function ConfigSection({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return <details className="config-section" open={open}><summary>{title}<span aria-hidden="true">＋</span></summary><div className="config-section-body">{children}</div></details>;
}
function Field({ name, label, value, type = "text" }: { name: string; label: string; value: string; type?: string }) {
  return <div className="config-field"><label htmlFor={name}>{label}</label><input id={name} name={name} type={type} defaultValue={value} /></div>;
}
function Text({ name, label, value, rows = 4 }: { name: string; label: string; value: string; rows?: number }) {
  return <div className="config-field"><label htmlFor={name}>{label}</label><textarea id={name} name={name} defaultValue={value} rows={rows} /></div>;
}
