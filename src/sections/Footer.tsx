import { BrandMark } from '../components/BrandMark';
import type { WorkspaceTabId } from '../data/workspaceDemo';

interface FooterProps {
  onSelectWorkspaceTab: (tab: WorkspaceTabId) => void;
}

export function Footer({ onSelectWorkspaceTab }: FooterProps) {
  return (
    <footer className="border-t border-[#FAF7F2]/10 bg-[#0A1C18] py-12 text-[#C8D8D2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <BrandMark size={30} />
              <span className="font-display text-base font-semibold text-[#FAF7F2]">
                ScholarshipFlow AI
              </span>
            </a>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9EB5AD]">
              One calm workspace to explore universities worldwide, compare international
              scholarships, check eligibility, and prepare human-approved applications.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-sm">
            <a
              href="#preview"
              onClick={() => onSelectWorkspaceTab('universities')}
              className="text-[#C8D8D2] transition-colors hover:text-[#F3C15A]"
            >
              Universities
            </a>
            <a
              href="#preview"
              onClick={() => onSelectWorkspaceTab('scholarships')}
              className="text-[#C8D8D2] transition-colors hover:text-[#F3C15A]"
            >
              Scholarships
            </a>
            <a
              href="#countries"
              className="text-[#C8D8D2] transition-colors hover:text-[#F3C15A]"
            >
              Countries
            </a>
            <a
              href="#how-it-works"
              className="text-[#C8D8D2] transition-colors hover:text-[#F3C15A]"
            >
              How It Works
            </a>
            <a href="#faq" className="text-[#C8D8D2] transition-colors hover:text-[#F3C15A]">
              FAQ
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#FAF7F2]/12 pt-6 text-xs leading-relaxed text-[#9EB5AD] sm:flex-row sm:items-center">
          <p className="max-w-3xl">
            <strong className="text-[#FAF7F2]">Disclaimer:</strong> Independent preparation
            workspace—not affiliated with any government scholarship body or listed university. All
            workspace records are illustrative sample data; verify final deadlines on official
            portals.
          </p>
          <span className="font-mono-meta shrink-0 text-[11px] text-[#9EB5AD]">
            Frontend Demo
          </span>
        </div>
      </div>
    </footer>
  );
}
