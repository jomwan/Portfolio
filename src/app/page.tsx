import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollMorphStage from "@/components/motion/ScrollMorphStage";
import LedgerScrollMorph from "@/components/motion/LedgerScrollMorph";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Educations from "@/components/Educations";
import LinkedInSection from "@/components/LinkedInSection";
import Contact from "@/components/Contact";
import InteractiveBlueprint3D from "@/components/motion/InteractiveBlueprint3D";
import { SectionScrollDeck } from "@/components/motion/EditorialMotion";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Cursor- & scroll-reactive 3D topographic blueprint mesh */}
      <InteractiveBlueprint3D />

      <div className="relative z-10">
        <Navbar />

        <SectionScrollDeck isFirst>
          <Hero />
        </SectionScrollDeck>

        {/* Scroll Morph 1: Single Card (Portrait → Blueprint Spec → Banner) */}
        <ScrollMorphStage />

        {/* Scroll Morph 2: 3-Card Fanned Deck → Horizontal Strip → Ledger Rows */}
        <LedgerScrollMorph />

        <div className="space-y-4 sm:space-y-6">
          <SectionScrollDeck>
            <Projects />
          </SectionScrollDeck>

          <SectionScrollDeck>
            <About />
          </SectionScrollDeck>

          <SectionScrollDeck>
            <Skills />
          </SectionScrollDeck>

          <SectionScrollDeck>
            <Educations />
          </SectionScrollDeck>

          <SectionScrollDeck>
            <LinkedInSection />
          </SectionScrollDeck>

          <SectionScrollDeck isLast>
            <Contact />
          </SectionScrollDeck>
        </div>
      </div>
    </main>
  );
}
