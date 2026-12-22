import Image from "next/image";
import type { ReactNode } from "react";
import { IMAGES } from "@/data/images";
import { SITE } from "@/data/company";
import { Parallax } from "@/components/motion/Parallax";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Button } from "@/components/ui/Button";

/** Closing statement shared by several pages. */
export function FinalCta({
  title = (
    <>
      Every remarkable home begins with <em className="italic text-stone">a conversation.</em>
    </>
  ),
  eyebrow = "Private enquiries",
  image = IMAGES.resortBlueHour,
}: {
  title?: ReactNode;
  eyebrow?: string;
  image?: { src: string; alt: string };
}) {
  return (
    <section data-section="Begin" className="relative isolate overflow-hidden py-32 sm:py-48">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Parallax speed={12} className="absolute -inset-y-[14%] inset-x-0">
          <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-ink/70" />
      </div>
      <div className="container-x flex flex-col items-center text-center">
        <p className="label-mono mb-10 text-ivory/70">{eyebrow}</p>
        <SplitReveal as="h2" className="display-xl max-w-[16ch] text-balance">
          {title}
        </SplitReveal>
        <div className="mt-14 flex flex-col items-center gap-6 sm:flex-row">
          <Button href="/contact" size="lg">
            Arrange a consultation
          </Button>
          <a href={`mailto:${SITE.email}`} className="label-mono link-underline text-ivory/75 hover:text-ivory">
            {SITE.email}
          </a>
        </div>
      </div>
    </section>
  );
}
