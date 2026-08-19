import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { ServicesPreview } from "@/components/home/services-preview";
import { Approach } from "@/components/home/approach";
import { ProductionProof } from "@/components/home/production-proof";
import { FinalCta } from "@/components/home/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ServicesPreview />
      <Approach />
      <ProductionProof />
      <FinalCta />
    </>
  );
}
