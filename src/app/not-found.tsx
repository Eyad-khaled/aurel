import type { Metadata } from "next";
import Image from "next/image";
import { IMAGES } from "@/data/images";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image src={IMAGES.whiteGeometry.src} alt="" fill sizes="100vw" className="object-cover opacity-25 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
      </div>
      <div className="container-x pt-[calc(var(--nav-h)+4rem)] pb-16 sm:pb-24">
        <p className="label-mono tabular-nums text-bronze-light">Error 404 · 00.0000° N, 00.0000° E</p>
        <h1 className="display-xxl mt-8">
          No such <em className="italic text-stone">address.</em>
        </h1>
        <p className="mt-10 max-w-md text-pretty text-[1.0625rem] leading-relaxed text-ivory/65">
          The page or property you were looking for has moved, been sold privately, or never existed.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/properties" size="lg">
            Browse properties
          </Button>
          <Button href="/" variant="outline" size="lg" icon={false}>
            Return home
          </Button>
        </div>
      </div>
    </section>
  );
}
