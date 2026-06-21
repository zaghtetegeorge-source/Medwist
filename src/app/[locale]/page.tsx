import { Hero } from "@/components/home/Hero";
import { WhyMidwest } from "@/components/home/WhyMidwest";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { FeaturedPrograms } from "@/components/home/FeaturedPrograms";
import { PartnerUniversities } from "@/components/home/PartnerUniversities";
import { Accreditations } from "@/components/home/Accreditations";
import { BlogPreview } from "@/components/home/BlogPreview";
import { SuccessStoriesSection } from "@/components/home/SuccessStoriesSection";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyMidwest />
      <ServicesOverview />
      <FeaturedPrograms />
      <PartnerUniversities />
      <Accreditations />
      <BlogPreview />
      <SuccessStoriesSection />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
