import { useEffect, useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { BrandProfileBuilder } from "@/components/landing/BrandProfileBuilder";
import { AutonomousFlywheel } from "@/components/landing/AutonomousFlywheel";
import { AutoLearnCycleDemo } from "@/components/landing/AutoLearnCycleDemo";
import { CreativesShowcase } from "@/components/landing/CreativesShowcase";
import { VideoShowcase } from "@/components/landing/VideoShowcase";
import { ComparisonTable } from "@/components/landing/ComparisonTable";
import { PricingSection } from "@/components/landing/PricingSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { ResourcesSection } from "@/components/landing/ResourcesSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { DemoModal } from "@/components/landing/DemoModal";
import { EarlyAccessModal, openEarlyAccess } from "@/components/landing/EarlyAccessModal";

export type Route = "home" | "how";

/** "How it works" lives at its own crawlable path, /how-it-works. */
export function routeFromPath(path: string): Route {
  return path.replace(/\/+$/, "") === "/how-it-works" ? "how" : "home";
}

export default function App({ path }: { path: string }) {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const route = routeFromPath(path);
  useEffect(() => {
    if (route === "home") {
      const id = window.location.hash.slice(1);
      if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
  }, [route]);

  const handleScrollToVault = () => {
    document.getElementById("brand-vault")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col selection:bg-primary/30 selection:text-white">
      <Navbar
        onOpenDemo={() => setIsDemoModalOpen(true)}
        onOpenGetStarted={() => openEarlyAccess("navbar")}
      />

      <main className="flex-1">
        {route === "how" ? (
          <HowItWorks />
        ) : (
          <>
        <Hero onScrollToVault={handleScrollToVault} onOpenDemo={() => setIsDemoModalOpen(true)} />
        <BrandProfileBuilder
          onAutopilotActivated={() => {
            document.getElementById("auto-learn")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <AutonomousFlywheel />
        <AutoLearnCycleDemo />
        <CreativesShowcase />
        <VideoShowcase onOpenDemo={() => setIsDemoModalOpen(true)} />
        <ComparisonTable />
        <PricingSection />
        <FaqSection />
        <ResourcesSection />
        <AboutSection />
        <CtaSection onStartWithUrl={() => handleScrollToVault()} />
          </>
        )}
      </main>

      <Footer />

      <EarlyAccessModal />

      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        onOpenVault={handleScrollToVault}
      />
    </div>
  );
}
