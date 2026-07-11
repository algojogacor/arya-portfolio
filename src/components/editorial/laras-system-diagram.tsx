const verticals = [
  ["01", "Documents"],
  ["02", "Applications"],
  ["03", "Interview"],
  ["04", "English"],
  ["05", "Essays"],
] as const;

export function LarasSystemDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "laras-system is-compact" : "laras-system"} role="img" aria-label="Laras product architecture: one verified profile connected to documents, applications, interview preparation, English practice, and opportunity essays">
      <svg className="laras-system-lines" viewBox="0 0 100 100" aria-hidden="true">
        <line x1="50" y1="50" x2="50" y2="10" />
        <line x1="50" y1="50" x2="88" y2="37" />
        <line x1="50" y1="50" x2="74" y2="86" />
        <line x1="50" y1="50" x2="26" y2="86" />
        <line x1="50" y1="50" x2="12" y2="37" />
        <circle cx="50" cy="50" r="28" />
      </svg>
      <div className="laras-core">
        <svg className="laras-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M6 30 C 12 30, 18 24, 22 16 S 30 6, 34 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="34" cy="8" r="3.4" />
          <circle cx="6" cy="30" r="2.6" />
        </svg>
        <span>One verified</span>
        <strong>Profile</strong>
        <small>source of truth</small>
      </div>
      {verticals.map(([number, label], index) => (
        <div className={`laras-node laras-node-${index + 1}`} key={label}>
          <span>{number}</span>
          <strong>{label}</strong>
        </div>
      ))}
    </div>
  );
}
