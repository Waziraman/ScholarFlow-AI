import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './sections/Navbar';
import { CraftHeroSection } from './sections/CraftHeroSection';
import { CountriesSection } from './sections/CountriesSection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { ProductPreviewSection } from './sections/ProductPreviewSection';
import { FaqSection } from './sections/FaqSection';
import { FinalCtaSection } from './sections/FinalCtaSection';
import { Footer } from './sections/Footer';
import type { WorkspaceTabId } from './data/workspaceDemo';

export function App() {
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTabId>('scholarships');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF7F2] text-[#13201C]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#0F5C4C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF7F2]"
        >
          Skip to main content
        </a>
        <Navbar
          activeWorkspaceTab={workspaceTab}
          onSelectWorkspaceTab={setWorkspaceTab}
        />
        <main id="main-content">
          <CraftHeroSection onOpenWorkspaceTab={setWorkspaceTab} />
          <CountriesSection onSelectDestination={setWorkspaceTab} />
          <HowItWorksSection />
          <ProductPreviewSection
            activeTab={workspaceTab}
            onTabChange={setWorkspaceTab}
          />
          <FaqSection />
          <FinalCtaSection />
        </main>
        <Footer onSelectWorkspaceTab={setWorkspaceTab} />
      </div>
    </MotionConfig>
  );
}

export default App;
