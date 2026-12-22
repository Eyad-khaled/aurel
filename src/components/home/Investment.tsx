import Image from "next/image";
import { IMAGES } from "@/data/images";
import { INVESTMENT_STATS } from "@/data/company";
import { Counter } from "@/components/motion/Counter";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function Investment() {
  return (
    <section data-section="Investment" className="relative isolate overflow-hidden py-28 sm:py-40">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Parallax speed={10} className="absolute -inset-y-[12%] inset-x-0">
          <Image src={IMAGES.glassCanyon.src} alt="" fill sizes="100vw" className="object-cover opacity-30" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
      </div>

      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-16">
        <div className="col-span-12 lg:col-span-6">
          <Eyebrow index="06" className="mb-8">
            Investment advisory
          </Eyebrow>
          <SplitReveal as="h2" className="display-lg text-balance">
            Property as a <em className="italic text-stone">considered</em> asset.
          </SplitReveal>
          <p className="mt-10 max-w-lg text-pretty text-[1.0625rem] leading-relaxed text-ivory/65">
            From dollar-denominated villas in New Cairo to income apartments in Downtown Dubai and
            long-hold houses in Kensington, we build cross-border portfolios around yield, growth
            and the preservation of capital.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Button href="/contact?type=investment" size="lg">
              Book a consultation
            </Button>
            <span className="label-mono text-ivory/45">45-minute call · No obligation</span>
          </div>
        </div>

        <Reveal
          className="col-span-12 grid grid-cols-2 self-end border-t border-ivory/15 lg:col-span-5 lg:col-start-8"
          stagger={0.1}
        >
          {INVESTMENT_STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-reveal
              className={`flex flex-col gap-3 border-b border-ivory/15 py-8 ${i % 2 === 0 ? "border-r pr-4 sm:pr-8" : "pl-4 sm:pl-8"}`}
            >
              <p className="font-serif text-[clamp(2.75rem,5vw,4.5rem)] leading-none tracking-[-0.02em]">
                <Counter value={stat.value} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="label-mono max-w-[14rem] text-stone">{stat.label}</p>
            </div>
          ))}
          <p className="label-mono col-span-2 pt-6 text-ivory/35" data-reveal>
            Illustrative figures for this demonstration brand. Past performance is not a guide to future returns.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
