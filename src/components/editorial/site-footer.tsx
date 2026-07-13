import Link from "next/link";
import { getSettings } from "@/lib/content";

export async function SiteFooter() {
  const settings = await getSettings();
  const connect = [
    ["GitHub", settings.githubUrl],
    ["LinkedIn", settings.linkedinUrl],
    ["Instagram", settings.instagramUrl],
    ["Email", `mailto:${settings.email}`],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-identity">
          <span className="footer-mark" aria-hidden="true">桜</span>
          <div><Link href="/" data-editor-entity="settings" data-editor-field="name">{settings.name}</Link><p data-editor-entity="settings" data-editor-field="heroStatement">{settings.heroStatement}</p></div>
        </div>
        <nav aria-label="Footer explore links"><h2>Explore</h2><Link href="/#work">Selected work</Link><Link href="/work">All projects</Link><Link href="/writing">All writing</Link><Link href="/#guestbook">Guestbook</Link></nav>
        <nav aria-label="Footer connect links"><h2>Connect</h2>{connect.map(([label, href]) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>{label} ↗</a>)}</nav>
      </div>
      <div className="shell footer-meta"><span>Built in Surabaya · {new Date().getFullYear()}</span><span data-editor-entity="settings" data-editor-field="timezone">{settings.timezone}</span><a href="/#home">Return to top ↑</a></div>
    </footer>
  );
}
