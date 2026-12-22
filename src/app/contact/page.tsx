import type { Metadata } from "next";
import { Suspense } from "react";
import { OFFICES, SITE } from "@/data/company";
import { ContactForm } from "@/components/forms/ContactForm";
import { LocalClock } from "@/components/layout/LocalClock";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Contact",
  description: "Begin a private conversation with AUREL in Cairo, Dubai or London.",
};

export default function ContactPage() {
  return (
    <div data-page="contact" className="pt-[calc(var(--nav-h)+4rem)] pb-28 sm:pt-[calc(var(--nav-h)+6rem)] sm:pb-40">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-20">
        <div className="col-span-12 lg:col-span-5">
          <Eyebrow className="mb-10">Private enquiries</Eyebrow>
          <SplitReveal as="h1" trigger="load" delay={0.1} className="display-xl text-balance">
            Begin a <em className="italic text-stone">private</em> conversation.
          </SplitReveal>
          <Reveal className="mt-14" delay={0.3}>
            <p data-reveal className="max-w-md text-pretty text-[1.0625rem] leading-relaxed text-ivory/65">
              Whether you are buying, selling or building a portfolio, a partner will reply personally,
              in confidence and usually within one business day.
            </p>
            <div data-reveal className="mt-10 flex flex-col gap-2">
              <a href={`mailto:${SITE.email}`} className="link-underline self-start font-serif text-3xl">
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="link-underline label-mono self-start text-ivory/70">
                {SITE.phone}
              </a>
            </div>
          </Reveal>

          <Reveal as="ul" className="mt-16 border-t border-ivory/12" stagger={0.08}>
            {OFFICES.map((office) => (
              <li key={office.city} data-reveal className="grid grid-cols-2 gap-4 border-b border-ivory/12 py-6">
                <div>
                  <p className="font-serif text-2xl">{office.city}</p>
                  <div className="mt-2">
                    <LocalClock city="Local" timeZone={office.timezone} />
                  </div>
                </div>
                <address className="text-sm leading-relaxed text-ivory/60 not-italic">
                  {office.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="mt-2 block text-ivory/80 hover:text-ivory">
                    {office.phone}
                  </a>
                  <span className="label-mono mt-1 block text-ivory/40">{office.hours}</span>
                </address>
              </li>
            ))}
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:pt-4">
          <Reveal delay={0.4} y={30}>
            <Suspense fallback={<div className="h-[640px]" aria-hidden />}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
