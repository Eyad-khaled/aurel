import type { Metadata } from "next";
import Image from "next/image";
import { IMAGES } from "@/data/images";
import { APPROACH_STEPS, PRINCIPLES, SERVICES, TEAM } from "@/data/company";
import { pad } from "@/lib/utils";
import { ServiceList } from "@/components/about/ServiceList";
import { FinalCta } from "@/components/home/FinalCta";
import { SectionIndicator } from "@/components/layout/SectionIndicator";
import { Counter } from "@/components/motion/Counter";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: "AUREL is a private real estate advisory founded in 2011, with offices in Cairo, Dubai and London.",
};

const WHY = [
  { value: 15, suffix: "", label: "Years advising private clients" },
  { value: 9, suffix: "", label: "Languages spoken across the team" },
  { value: 86, suffix: "%", label: "Of clients who return or refer" },
  { value: 1, suffix: "", label: "Partner per client, start to finish" },
];

const REASONS = [
  { title: "Independent", text: "We are owned by our partners. No developer, bank or fund influences the advice we give." },
  { title: "Cross-border", text: "One relationship across Egypt, the UAE and the UK, with legal and tax partners in each." },
  { title: "Discreet", text: "Confidentiality agreements as standard. Many of our transactions are never made public." },
];

export default function AboutPage() {
  return (
    <div data-page="about">
      <PageHeader
        eyebrow="About AUREL"
        title={
          <>
            A practice built on <em className="italic text-stone">fewer, better</em> decisions.
          </>
        }
        intro="Founded in Cairo in 2011, AUREL advises families, founders and investors on exceptional property across five markets. We remain deliberately small, so that every client is known by name."
        meta={
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="label-mono text-stone">Offices</dt>
              <dd className="mt-2">Cairo · Dubai · London</dd>
            </div>
            <div>
              <dt className="label-mono text-stone">Founded</dt>
              <dd className="mt-2">2011</dd>
            </div>
          </dl>
        }
        image={IMAGES.livingArches}
      />

      {/* Philosophy */}
      <section data-section="Philosophy" className="py-28 sm:py-40">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 lg:col-span-3">
            <Eyebrow index="01">Philosophy</Eyebrow>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <SplitReveal as="p" className="display-md text-pretty">
              We believe a home is the most personal investment most people will ever make, and that it
              deserves the same rigour as any other. Our role is to bring judgement, not volume:{" "}
              <em className="italic text-stone">to say no as often as yes.</em>
            </SplitReveal>
            <Reveal as="ol" className="mt-20 grid gap-px bg-ivory/10 md:grid-cols-3" stagger={0.1}>
              {PRINCIPLES.map((p, i) => (
                <li key={p.title} data-reveal className="bg-ink py-8 md:pr-8 md:not-first:pl-8">
                  <span className="label-mono text-bronze-light">{pad(i + 1)}</span>
                  <h3 className="mt-4 font-serif text-[1.75rem] leading-tight">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ivory/60">{p.text}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section data-section="Our approach" className="border-t border-ivory/10 py-28 sm:py-40">
        <div className="container-x">
          <div className="grid grid-cols-12 gap-x-6 gap-y-12">
            <div className="col-span-12 lg:col-span-6">
              <Eyebrow index="02" className="mb-8">
                Our approach
              </Eyebrow>
              <SplitReveal as="h2" className="display-lg text-balance">
                Four steps, <em className="italic text-stone">no shortcuts.</em>
              </SplitReveal>
            </div>
            <ImageReveal
              src={IMAGES.drafting.src}
              alt={IMAGES.drafting.alt}
              sizes="(min-width: 1024px) 33vw, 100vw"
              direction="left"
              className="col-span-12 aspect-[16/10] lg:col-span-5 lg:col-start-8"
            />
          </div>
          <Reveal as="ol" className="mt-20 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
            {APPROACH_STEPS.map((step, i) => (
              <li key={step.title} data-reveal className="relative pt-10 sm:pr-8">
                <span className="absolute inset-x-0 top-0 h-px bg-ivory/15" />
                <span className="absolute top-0 left-0 h-px w-12 bg-bronze-light" />
                <span className="label-mono text-stone">Step {pad(i + 1)}</span>
                <h3 className="mt-6 font-serif text-[2.25rem] leading-none">{step.title}</h3>
                <p className="mt-5 max-w-xs leading-relaxed text-ivory/60">{step.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Expertise */}
      <section data-section="Expertise" className="bg-ivory py-28 text-ink sm:py-40">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow index="03" className="mb-8 text-ash">
              Our expertise
            </Eyebrow>
            <SplitReveal as="h2" className="display-md text-balance">
              Five disciplines, <em className="italic text-bronze">one relationship.</em>
            </SplitReveal>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <ServiceList services={SERVICES} />
          </div>
        </div>
      </section>

      {/* Team */}
      <section data-section="The team" className="py-28 sm:py-40">
        <div className="container-x">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8">
            <div className="col-span-12 lg:col-span-7">
              <Eyebrow index="04" className="mb-8">
                The partners
              </Eyebrow>
              <SplitReveal as="h2" className="display-lg text-balance">
                The people <em className="italic text-stone">you will know.</em>
              </SplitReveal>
            </div>
            <p className="col-span-12 self-end leading-relaxed text-ivory/60 lg:col-span-4 lg:col-start-9">
              Each client works with one partner throughout, supported by a small team of analysts,
              lawyers and project managers.
            </p>
          </div>
          <Reveal className="mt-20 grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-3" stagger={0.08} y={50}>
            {TEAM.map((member, i) => (
              <figure key={member.name} data-reveal className={`group ${i % 3 === 1 ? "lg:mt-20" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
                  <Image
                    src={member.portrait.src}
                    alt={member.portrait.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover grayscale transition-[filter,scale] duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <span className="label-mono absolute top-3 left-3 rounded-full bg-ink/60 px-3 py-1.5 backdrop-blur">{member.office}</span>
                </div>
                <figcaption className="pt-5">
                  <p className="font-serif text-[1.6rem] leading-tight sm:text-[1.9rem]">{member.name}</p>
                  <p className="label-mono mt-2 text-bronze-light">{member.role}</p>
                  <p className="mt-4 hidden max-w-sm text-[0.95rem] leading-relaxed text-ivory/55 sm:block">{member.bio}</p>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Why AUREL */}
      <section data-section="Why AUREL" className="border-t border-ivory/10 py-28 sm:py-40">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow index="05" className="mb-8">
              Why AUREL
            </Eyebrow>
            <SplitReveal as="h2" className="display-lg text-balance">
              Advice you can <em className="italic text-stone">build a life on.</em>
            </SplitReveal>
            <Reveal as="ul" className="mt-14 border-t border-ivory/12" stagger={0.1}>
              {REASONS.map((r) => (
                <li key={r.title} data-reveal className="border-b border-ivory/12 py-6">
                  <h3 className="font-serif text-2xl">{r.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-ivory/60">{r.text}</p>
                </li>
              ))}
            </Reveal>
          </div>
          <Reveal className="col-span-12 grid grid-cols-2 gap-px self-end bg-ivory/10 lg:col-span-6 lg:col-start-7" stagger={0.08}>
            {WHY.map((stat) => (
              <div key={stat.label} data-reveal className="bg-ink py-10 pr-4 sm:pr-8">
                <p className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-none">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="label-mono mt-4 max-w-[13rem] text-stone">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FinalCta image={IMAGES.poolDeckSea} />
      <SectionIndicator />
    </div>
  );
}
