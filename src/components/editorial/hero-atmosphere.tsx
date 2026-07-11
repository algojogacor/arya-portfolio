"use client";

import { useEffect } from "react";

export function HeroAtmosphere() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero-section");
    if (!hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    let frame = 0;

    const reset = () => {
      hero.style.setProperty("--hero-x", "0px");
      hero.style.setProperty("--hero-y", "0px");
      hero.style.setProperty("--hero-scroll", "0px");
      hero.style.setProperty("--hero-dim", "0");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced.matches || coarse.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        if (event.clientY < rect.top || event.clientY > rect.bottom) return;
        const x = (event.clientX / window.innerWidth - 0.5) * 14;
        const y = (event.clientY / window.innerHeight - 0.5) * 9;
        hero.style.setProperty("--hero-x", `${x.toFixed(2)}px`);
        hero.style.setProperty("--hero-y", `${y.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (reduced.matches) return reset();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(hero.offsetHeight, 1)));
        hero.style.setProperty("--hero-scroll", `${(progress * 24).toFixed(2)}px`);
        hero.style.setProperty("--hero-dim", `${(progress * 0.28).toFixed(3)}`);
      });
    };

    const onLeave = () => {
      hero.style.setProperty("--hero-x", "0px");
      hero.style.setProperty("--hero-y", "0px");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    reduced.addEventListener("change", reset);
    onScroll();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointerleave", onLeave);
      reduced.removeEventListener("change", reset);
    };
  }, []);

  return null;
}
