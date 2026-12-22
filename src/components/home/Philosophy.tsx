import { IMAGES } from "@/data/images";
import { PRINCIPLES } from "@/data/company";
import { pad } from "@/lib/utils";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Philosophy: a sticky architectural photograph (CSS sticky, no JS pinning)
 * beside the three principles that define the firm.
 */
export function Philosophy() {
  return (
    <section data-section="Philosophy" className="relative py-28 sm:py-40">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-16">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <ImageReveal
              src={IMAGES.darkFacade.src}
              alt={IMAGES.darkFacade.alt}
              sizes="(min-width: 1024px) 40vw, 100vw"
              direction="down"
              parallax={10}
              className="aspect-[4/5] w-full"
            />
            <p className="label-mono mt-4 flex justify-between text-stone">
              <span>Fig. 01: Material honesty</span>
              <span>New Cairo, 2024</span>
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Eyebrow index="04" className="mb-8">
            Philosophy
          </Eyebrow>
          <SplitReveal as="h2" className="display-lg text-balance">
            Luxury is not what a home shows. <em className="italic text-stone">It is what it allows.</em>
          </SplitReveal>
          <p className="mt-10 max-w-lg text-pretty text-[1.0625rem] leading-relaxed text-ivory/65">
            Space to think. Privacy without isolation. Light that changes through the day.
            Architecture that will still feel right in thirty years. These are the qualities we
            look for, and they rarely appear in a listing.
          </p>

          <Reveal as="ol" className="mt-20 border-t border-ivory/12" stagger={0.12}>
            {PRINCIPLES.map((principle, i) => (
              <li
                key={principle.title}
                data-reveal
                className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ivory/12 py-10 sm:grid-cols-[5rem_1fr]"
              >
                <span className="label-mono pt-2 text-bronze-light">{pad(i + 1)}</span>
                <div>
                  <h3 className="display-sm transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:translate-x-2">
                    {principle.title}
                  </h3>
                  <p className="mt-4 max-w-md text-pretty leading-relaxed text-ivory/60">{principle.text}</p>
                </div>
              </li>
            ))}
          </Reveal>

          <figure className="mt-20 border-l border-bronze pl-6 sm:pl-10">
            <blockquote className="font-serif text-2xl leading-snug text-ivory/90 italic sm:text-3xl">
              “We would rather present three homes that are exactly right than thirty that are nearly
              right.”
            </blockquote>
            <figcaption className="label-mono mt-6 text-stone">Karim Hassan, Founder</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
