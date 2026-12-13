import { MotionConfig } from "motion/react";
import { ScrollProgressBar } from "./components/ui/ScrollProgressBar";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TrustedBrandsSection } from "./components/TrustedBrandsSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { OutcomeBentoSection } from "./components/OutcomeBentoSection";
import { CoursesPricingSection } from "./components/CoursesPricingSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { GenCorpB2BSection } from "./components/GenCorpB2BSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-ink antialiased selection:bg-gold/30 selection:text-ink">
        <ScrollProgressBar />
        <div aria-hidden="true" className="noise-overlay" />
        <Navbar />
        <main className="w-full max-w-full overflow-x-clip">
          <HeroSection />
          <TrustedBrandsSection />
          <ComparisonSection />
          <OutcomeBentoSection />
          <CoursesPricingSection />
          <HowItWorksSection />
          <GenCorpB2BSection />
          <FaqSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
