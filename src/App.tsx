import { useRef } from "react";
import { AboutSection } from "./sections/AboutSection";
import { AutopsySection } from "./sections/AutopsySection";
import { PORSection } from "./sections/PORSection";
import { ContactSection } from "./sections/ContactSection";
import { HeroSection } from "./sections/HeroSection";
import { ProofSection } from "./sections/ProofSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { SkillsSection } from "./sections/SkillsSection";
import { WinsSection } from "./sections/WinsSection";
import { ScrollProgress } from "./components/ScrollProgress";
import { useLenis } from "./hooks/useLenis";
import { useLens } from "./lens/lensContext";
import { useScrollAnimations } from "./hooks/useScrollAnimations";

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const { lens } = useLens();

  useLenis();
  // rebuilt when the lens changes, because the order of cards and chips changes with it
  useScrollAnimations(appRef, lens.id);

  return (
    <div ref={appRef} className="app-shell">
      <ScrollProgress />
      <HeroSection />
      <ProofSection />
      <AboutSection />
      <PORSection />
      <SkillsSection />
      <ProjectsSection />
      <AutopsySection />
      <WinsSection />
      <ContactSection />
    </div>
  );
}
