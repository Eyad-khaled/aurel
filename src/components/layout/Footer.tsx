import { NAV_ITEMS, OFFICES, SITE, SOCIAL_LINKS } from "@/data/company";
import { LOCATIONS } from "@/data/locations";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { FooterTopButton } from "./FooterTopButton";

const YEAR = 2026;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-ink pt-24 text-ivory sm:pt-32">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-x-6 gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <p className="label-mono mb-6 text-stone">The AUREL Letter</p>
            <p className="display-sm mb-10 max-w-md text-balance">
              A quarterly note on the homes, markets and ideas shaping prime property.
            </p>
            <div className="max-w-md">
              <NewsletterForm />
            </div>
          </div>

          <nav aria-label="Footer" className="col-span-6 sm:col-span-4 lg:col-span-2 lg:col-start-7">
            <p className="label-mono mb-6 text-stone">Explore</p>
            <ul className="space-y-3">
              {[{ label: "Home", href: "/" }, ...NAV_ITEMS, { label: "Contact", href: "/contact" }].map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="link-underline text-[0.95rem] text-ivory/80 hover:text-ivory">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <p className="label-mono mb-6 text-stone">Markets</p>
            <ul className="space-y-3">
              {LOCATIONS.map((l) => (
                <li key={l.slug}>
                  <TransitionLink
                    href={`/properties?location=${l.slug}`}
                    className="link-underline text-[0.95rem] text-ivory/80 hover:text-ivory"
                  >
                    {l.name}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 sm:col-span-4 lg:col-span-2">
            <p className="label-mono mb-6 text-stone">Contact</p>
            <ul className="space-y-3 text-[0.95rem]">
              <li>
                <a href={`mailto:${SITE.email}`} className="link-underline text-ivory/80 hover:text-ivory">
                  {SITE.email}
                </a>
              </li>
              {OFFICES.map((o) => (
                <li key={o.city} className="flex justify-between gap-4 text-ivory/80">
                  <span>{o.city}</span>
                  <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="link-underline tabular-nums text-ivory/55 hover:text-ivory">
                    {o.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-6 border-t border-ivory/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex gap-6">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono link-underline text-ivory/70 hover:text-ivory"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label-mono text-ivory/40">
            © {YEAR} AUREL Advisory. All rights reserved. Fictional brand for demonstration.
          </p>
          <FooterTopButton />
        </div>
      </div>

      <div aria-hidden className="container-x select-none pb-2">
        <SplitReveal
          type="chars"
          stagger={0.05}
          duration={1.6}
          start="top 98%"
          className="text-center font-serif text-[24.5vw] leading-[0.78] tracking-[0.02em] text-ivory/[0.07] 3xl:text-[440px]"
        >
          AUREL
        </SplitReveal>
      </div>
    </footer>
  );
}
