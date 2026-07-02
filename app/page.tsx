import Hero from "@/components/landing/Hero/Hero";
import About from "@/components/landing/About/About";
import Benefits from "@/components/landing/Benefits/Benefits";
import FAQ from "@/components/landing/FAQ/FAQ";
import CTA from "@/components/landing/CTA/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Benefits />
      <FAQ />
      <CTA />
    </>
  );
}
