import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { ServicesPreview } from "@/components/home/services-preview";
import { Approach } from "@/components/home/approach";
import { ProductionProof } from "@/components/home/production-proof";
import { FinalCta } from "@/components/home/final-cta";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <PageStructuredData path="/" />
      <Hero />
      <SelectedWork />
      <ServicesPreview />
      <Approach />
      <ProductionProof />
      <FinalCta />
    </>
  );
}
