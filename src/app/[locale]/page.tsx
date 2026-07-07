import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/home/Hero";
import Showreel from "@/components/home/Showreel";
import LogoMarquee from "@/components/home/LogoMarquee";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyUs from "@/components/home/WhyUs";
import CaseStudyCards from "@/components/home/CaseStudyCards";
import Process from "@/components/home/Process";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <Showreel />
      <LogoMarquee />
      <ServicesGrid />
      <WhyUs />
      <CaseStudyCards />
      <Process />
      <FAQ />
      <FinalCTA />
    </>
  );
}
