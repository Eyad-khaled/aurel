"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { NAV_ITEMS, OFFICES, SITE, SOCIAL_LINKS } from "@/data/company";
import { pad } from "@/lib/utils";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useSmoothScroll } from "./SmoothScroll";

const LINKS = [{ label: "Home", href: "/" }, ...NAV_ITEMS, { label: "Contact", href: "/contact" }];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const { lock, unlock } = useSmoothScroll();

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { visibility: "visible" })
        .fromTo(
          root.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" },
        )
        .from("[data-menu-link]", { yPercent: 110, duration: 1, stagger: 0.06, ease: "expo.out" }, 0.4)
        .from("[data-menu-meta]", { opacity: 0, y: 16, duration: 0.8, stagger: 0.05 }, 0.6);
    },
    { scope: root },
  );

  useEffect(() => {
    const timeline = tl.current;
    if (!timeline) return;
    if (open) {
      lock();
      timeline.timeScale(1).play();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        unlock();
      };
    }
    timeline.timeScale(1.8).reverse();
  }, [open, lock, unlock, onClose]);

  return (
    <div
      ref={root}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      className="invisible fixed inset-0 z-[75] flex flex-col bg-coal pt-[var(--nav-h)] lg:hidden"
      style={{ clipPath: "inset(0% 0% 100% 0%)" }}
    >
      <nav className="container-x flex flex-1 flex-col justify-center" aria-label="Mobile">
        <ul className="flex flex-col gap-1">
          {LINKS.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <div data-menu-link className="flex items-baseline gap-4">
                <span className="label-mono text-bronze-light">{pad(i + 1)}</span>
                <TransitionLink
                  href={item.href}
                  onClick={onClose}
                  className="font-serif text-[clamp(2.6rem,11vw,4.5rem)] leading-[1.08] text-ivory transition-colors active:text-bronze-light"
                >
                  {item.label}
                </TransitionLink>
              </div>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x grid grid-cols-2 gap-6 border-t border-ivory/10 py-8">
        <div data-menu-meta className="flex flex-col gap-2">
          <span className="label-mono text-stone">Enquiries</span>
          <a href={`mailto:${SITE.email}`} className="text-sm text-ivory">
            {SITE.email}
          </a>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="text-sm text-ivory/70">
            {SITE.phone}
          </a>
        </div>
        <div data-menu-meta className="flex flex-col gap-2">
          <span className="label-mono text-stone">Offices</span>
          <span className="text-sm text-ivory/70">{OFFICES.map((o) => o.city).join(" · ")}</span>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono text-ivory/70"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
