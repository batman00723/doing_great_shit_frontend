import { HeroSection } from "@/components/landing/HeroSection";
import { BentoGrid } from "@/components/landing/home/BentoGrid";
import { HowItWorks } from "@/components/landing/home/HowItWorks";
import { PublicShell } from "@/components/landing/home/PublicShell";

export default function Home() {
  return (
    <PublicShell>
      <HeroSection />
      <BentoGrid />
      <HowItWorks />
    </PublicShell>
  );
}
