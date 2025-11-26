import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Agents from "@/components/Agents";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <div className="fixed inset-0 bg-grid-pattern bg-grid pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.15)_0%,transparent_60%)] pointer-events-none z-0" />
      
      <Navigation />
      <Hero />
      <Problems />
      <Agents />
      <HowItWorks />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}

