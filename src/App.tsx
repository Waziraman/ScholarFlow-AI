import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScholarshipOrrery3D } from './animations/ScholarshipOrrery3D';
import { Navbar } from './sections/Navbar';
import { KineticTickerRTL } from './animations/KineticTickerRTL';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { ProductPreviewSection } from './sections/ProductPreviewSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { PricingSection } from './sections/PricingSection';
import { FaqSection } from './sections/FaqSection';
import { FinalCtaSection } from './sections/FinalCtaSection';
import { Footer } from './sections/Footer';
import type { WorkspaceTabId } from './data/workspaceDemo';

export function App() {
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTabId>('scholarships');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#02050E] text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#02050E]"
        >
          Skip to main content
        </a>
        <main id="main-content">
          <ScholarshipOrrery3D onOpenWorkspaceTab={setWorkspaceTab} />
          <Navbar />
          <KineticTickerRTL />
          <HowItWorksSection />
          <CapabilitiesSection onSelectCapability={setWorkspaceTab} />
          <ProductPreviewSection
            activeTab={workspaceTab}
            onTabChange={setWorkspaceTab}
          />
          <TestimonialsSection />
          <PricingSection />
          <FaqSection />
          <FinalCtaSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
