"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

/* Bar CTA mobile: muncul setelah hero terlewati supaya tidak
   bertabrakan dengan CTA hero dan tidak menutupi teks footer.
   Di desktop bar ini disembunyikan, tombol melayang yang bekerja. */
export function CtaBar({ href }: { href: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".jasa-hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={visible ? "jasa-cta-bar is-visible" : "jasa-cta-bar"} aria-hidden={!visible}>
      <span className="jasa-cta-bar-info">
        Konsultasi gratis
        <small>Mulai Rp800.000</small>
      </span>
      <a
        className="jasa-cta-bar-btn"
        href={href}
        target="_blank"
        rel="noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-label="Chat WhatsApp untuk konsultasi jasa website"
      >
        <MessageCircle size={17} aria-hidden="true" /> Chat WhatsApp
      </a>
    </div>
  );
}
