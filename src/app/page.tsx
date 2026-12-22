import { CollectionShowcase } from "@/components/home/CollectionShowcase";
import { Editorial } from "@/components/home/Editorial";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Investment } from "@/components/home/Investment";
import { LocationsExplorer } from "@/components/home/LocationsExplorer";
import { Philosophy } from "@/components/home/Philosophy";
import { SectionIndicator } from "@/components/layout/SectionIndicator";

export default function HomePage() {
  return (
    <div data-page="home">
      <Hero />
      <Intro />
      <FeaturedProperties />
      <CollectionShowcase />
      <Philosophy />
      <LocationsExplorer />
      <Investment />
      <Editorial />
      <FinalCta />
      <SectionIndicator />
    </div>
  );
}
