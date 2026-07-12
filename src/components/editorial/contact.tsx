import { ContactActions } from "@/components/editorial/contact-actions";
import { Reveal } from "@/components/editorial/reveal";
import { SakuraSeal } from "@/components/editorial/sakura-artwork";
import type { SiteSettingsData } from "@/lib/portfolio-data";

export function ContactSection({ settings }: { settings: SiteSettingsData }) {
  const socials = [
    ["GitHub", settings.githubUrl],
    ["LinkedIn", settings.linkedinUrl],
    ["Instagram", settings.instagramUrl],
    ["Certificates", settings.certificateBundleUrl],
    ["Resume", settings.resumeUrl],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <section id="contact" className="section section-contact">
      <div className="shell contact-grid">
        <Reveal className="contact-heading">
          <p className="section-index">05 / 連絡</p>
          <h2 data-editor-entity="settings" data-editor-field="contactTitle">{settings.contactTitle}</h2>
          <p className="contact-availability" data-editor-entity="settings" data-editor-field="availability">{settings.availability}</p>
        </Reveal>
        <Reveal className="contact-copy" delay={0.05}>
          <p data-editor-entity="settings" data-editor-field="contactBody">{settings.contactBody}</p>
          <div className="contact-context"><span data-editor-entity="settings" data-editor-field="location">{settings.location}</span><span data-editor-entity="settings" data-editor-field="timezone">{settings.timezone}</span></div>
          <a className="contact-email" href={`mailto:${settings.email}`} data-editor-entity="settings" data-editor-field="email">{settings.email}</a>
          <ContactActions email={settings.email} />
          <div className="social-list">
            {socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
          </div>
          <SakuraSeal className="contact-seal" />
        </Reveal>
      </div>
    </section>
  );
}
