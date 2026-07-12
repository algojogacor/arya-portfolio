import { SakuraArtwork, SakuraSeal } from "@/components/editorial/sakura-artwork";
import { Reveal } from "@/components/editorial/reveal";
import { HeroAtmosphere } from "@/components/editorial/hero-atmosphere";
import type { SiteSettingsData } from "@/lib/portfolio-data";

export function EditorialHero({ settings }: { settings: SiteSettingsData }) {
  const petalCount = 18;
  const nameParts = settings.name.trim().split(/\s+/);
  const subtitleName = nameParts[0]?.toLocaleUpperCase() === settings.heroTitle.trim().toLocaleUpperCase()
    ? nameParts.slice(1).join(" ")
    : settings.name;

  return (
    <section id="home" className="hero-section">
      <HeroAtmosphere />
      <div className="hero-paper-grain" aria-hidden="true" />
      <div className="hero-petals" aria-hidden="true">{Array.from({ length: petalCount }).map((_, index) => <span key={index} />)}</div>
      {settings.heroArtworkUrl ? (
        <img className="hero-sakura hero-sakura-image" src={settings.heroArtworkUrl} alt="" aria-hidden="true" data-editor-entity="settings" data-editor-field="heroArtworkUrl" />
      ) : (
        <SakuraArtwork className="hero-sakura" />
      )}

      <div className="shell hero-inner">
        <div className="hero-vertical-note" aria-hidden="true">
          <span>独立開発者</span>
          <span>スラバヤ</span>
        </div>

        <Reveal className="hero-title-block">
          <p className="hero-overline" data-editor-entity="settings" data-editor-field="heroEyebrow">{settings.heroEyebrow}</p>
          <h1 className="hero-title" data-editor-entity="settings" data-editor-field="heroTitle">{settings.heroTitle}</h1>
          <p className="hero-full-name" data-editor-entity="settings" data-editor-field="name">{subtitleName || settings.name}</p>
        </Reveal>

        <Reveal className="hero-introduction" delay={0.08}>
          <p className="hero-statement" data-editor-entity="settings" data-editor-field="heroStatement">{settings.heroStatement}</p>
          <p className="hero-description" data-editor-entity="settings" data-editor-field="heroDescription">{settings.heroDescription}</p>
        </Reveal>

        <Reveal className="hero-bottom" delay={0.14}>
          <a className="editorial-link hero-cta" href="#work">
            <span>Selected work</span>
            <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-signature" aria-hidden="true">
            <span>Code · systems · products</span>
            <SakuraSeal className="hero-seal" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
