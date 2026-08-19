import { Hero } from "@/components/sections/Hero";
import { ExperienceSelector } from "@/components/sections/ExperienceSelector";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { AcademyPreview } from "@/components/sections/AcademyPreview";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { SocialMedia } from "@/components/sections/SocialMedia";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceSelector />
      <FeaturedWork />
      <ServicesPreview />
      <AcademyPreview />
      <AboutPreview />
      <Testimonials />
      <SocialMedia />
      <FinalCTA />
    </>
  );
}
