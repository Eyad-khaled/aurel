"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useExperienceReady } from "@/lib/experience-store";
import { MOTION_QUERIES } from "@/lib/motion";
import { NAV_ITEMS } from "@/data/company";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { MobileMenu } from "./MobileMenu";
import { LocalClock } from "./LocalClock";

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function Navbar() {
  const pathname = usePathname();
  const ready = useExperienceReady();
  const header = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Solid background after leaving the top; hide on scroll down, return on scroll up.
  useGSAP(
    () => {
      const el = header.current;
      if (!el) return;
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          setScrolled(y > 40);
          const hide = self.direction === 1 && y > 480;
          gsap.to(el, { yPercent: hide ? -100 : 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        },
      });
      return () => st.kill();
    },
    { scope: header },
  );

  // Entrance once the loader / page cover is gone.
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        gsap.from("[data-nav-item]", {
          yPercent: -120,
          opacity: 0,
          duration: 1.2,
          stagger: 0.06,
          ease: "expo.out",
          delay: 0.35,
        });
      });
    },
    { scope: header, dependencies: [ready === true] },
  );

  const moveIndicatorTo = useCallback((target: HTMLElement | null) => {
    const bar = indicator.current;
    const list = linksRef.current;
    if (!bar || !list) return;
    if (!target) {
      gsap.to(bar, { opacity: 0, duration: 0.3 });
      return;
    }
    const listRect = list.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    gsap.to(bar, {
      x: rect.left - listRect.left + rect.width / 2 - 2,
      opacity: 1,
      duration: 0.7,
      ease: "expo.out",
    });
  }, []);

  const activeLink = useCallback(
    () =>
      linksRef.current?.querySelector<HTMLElement>("[data-active='true']") ?? null,
    [],
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => moveIndicatorTo(activeLink()));
    return () => cancelAnimationFrame(id);
  }, [pathname, moveIndicatorTo, activeLink]);

  // Close the menu whenever the route changes.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- route change closes the overlay
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        ref={header}
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-[background-color,border-color,backdrop-filter] duration-700",
          scrolled && !menuOpen
            ? "border-b border-ivory/8 bg-ink/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className="container-x flex h-[var(--nav-h)] items-center justify-between gap-6"
        >
          <div className="flex flex-1 items-center gap-10">
            <span data-nav-item className="block">
              <TransitionLink
                href="/"
                aria-label="AUREL — home"
                className="font-serif text-[1.6rem] leading-none tracking-[0.22em] text-ivory"
              >
                AUREL
              </TransitionLink>
            </span>
            <span data-nav-item className="hidden xl:block">
              <LocalClock />
            </span>
          </div>

          <ul
            ref={linksRef}
            className="relative hidden items-center gap-9 lg:flex"
            onMouseLeave={() => moveIndicatorTo(activeLink())}
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} data-nav-item>
                  <TransitionLink
                    href={item.href}
                    data-active={active}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={(e) => moveIndicatorTo(e.currentTarget)}
                    onFocus={(e) => moveIndicatorTo(e.currentTarget)}
                    className={cn(
                      "label-mono block py-3 transition-colors duration-300",
                      active ? "text-ivory" : "text-ivory/60 hover:text-ivory",
                    )}
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              );
            })}
            <span
              ref={indicator}
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 size-1 rounded-full bg-bronze-light opacity-0"
            />
          </ul>

          <div className="flex flex-1 items-center justify-end gap-3">
            <span data-nav-item className="hidden sm:block">
              <Button href="/contact" variant="outline" className="h-11 px-5">
                Private Enquiry
              </Button>
            </span>
            <span data-nav-item className="lg:hidden">
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="relative flex size-11 items-center justify-center rounded-full border border-ivory/20"
              >
                <span
                  className={cn(
                    "absolute h-px w-4.5 bg-ivory transition-transform duration-500 ease-[var(--ease-luxe)]",
                    menuOpen ? "rotate-45" : "-translate-y-[3px]",
                  )}
                />
                <span
                  className={cn(
                    "absolute h-px w-4.5 bg-ivory transition-transform duration-500 ease-[var(--ease-luxe)]",
                    menuOpen ? "-rotate-45" : "translate-y-[3px]",
                  )}
                />
              </button>
            </span>
          </div>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
