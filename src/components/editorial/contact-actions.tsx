"use client";

import { useState } from "react";

export function ContactActions({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="contact-actions">
      <a className="contact-action contact-action-primary" href={`mailto:${email}`}>
        Write an email <span aria-hidden="true">↗</span>
      </a>
      <button className="contact-action" type="button" onClick={copyEmail} aria-live="polite">
        {copied ? "Email copied" : "Copy address"}
      </button>
    </div>
  );
}
