import { Reveal } from "@/components/editorial/reveal";
import type { SiteSettingsData } from "@/lib/portfolio-data";

export function SignalsSection({ settings }: { settings: SiteSettingsData }) {
  return (
    <section className="section section-signals" aria-label="Portfolio signals">
      <div className="shell">
        <Reveal className="signals-grid">
          {settings.signals.map((signal, index) => (
            <article key={`${signal.value}-${signal.label}`} className="signal-card" data-editor-entity="settings" data-editor-field={`signals.${index}.detail`}>
              <p className="signal-value" data-editor-entity="settings" data-editor-field={`signals.${index}.value`}>{signal.value}</p>
              <h3 className="signal-label" data-editor-entity="settings" data-editor-field={`signals.${index}.label`}>{signal.label}</h3>
              <p className="signal-detail" data-editor-entity="settings" data-editor-field={`signals.${index}.detail`}>{signal.detail}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
