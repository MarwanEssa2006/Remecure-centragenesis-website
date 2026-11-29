import { BrandPhilosophyBand } from "@/components/home/BrandPhilosophyBand";
import { CollectionIntroBand } from "@/components/home/CollectionIntroBand";
import { FormulationStatementBand } from "@/components/home/FormulationStatementBand";
import { HeroSection } from "@/components/home/HeroSection";
import { ProductShowcaseGrid } from "@/components/home/ProductShowcaseGrid";
import { TransparencyBanner } from "@/components/home/TransparencyBanner";
import { ValuePillarGrid } from "@/components/home/ValuePillarGrid";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CollectionIntroBand />
      <ProductShowcaseGrid />
      <FormulationStatementBand />
      <BrandPhilosophyBand />
      <ValuePillarGrid />
      <TransparencyBanner />
    </>
  );
}
