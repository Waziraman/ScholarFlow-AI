import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandMark } from '../components/BrandMark';
import { useScrollSpy } from '../hooks/useScrollSpy';
import type { WorkspaceTabId } from '../data/workspaceDemo';

interface NavItem {
  label: string;
  href: string;
  sectionId: string;
  workspaceTab?: WorkspaceTabId;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Universities', href: '#preview', sectionId: 'preview', workspaceTab: 'universities' },
  { label: 'Scholarships', href: '#preview', sectionId: 'preview', workspaceTab: 'scholarships' },
  { label: 'Countries', href: '#countries', sectionId: 'countries' },
  { label: 'How It Works', href: '#how-it-works', sectionId: 'how-it-works' },
  { label: 'FAQ', href: '#faq', sectionId: 'faq' },
];

const SECTION_IDS = ['top', 'countries', 'how-it-works', 'preview', 'faq', 'get-started'] as const;

interface NavbarProps {
  activeWorkspaceTab: WorkspaceTabId;
  onSelectWorkspaceTab: (tab: WorkspaceTabId) => void;
}

export function Navbar({ activeWorkspaceTab, onSelectWorkspaceTab }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS, 140);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (item: NavItem) => {
    if (item.workspaceTab) {
      onSelectWorkspaceTab(item.workspaceTab);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#13201C]/10 bg-[#FAF7F2]/92 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none"
        >
          <BrandMark size={30} />
          <span className="font-display truncate text-sm font-bold tracking-tight text-[#13201C] sm:text-base">
            ScholarshipFlow AI
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((link) => {
            const isActive = link.workspaceTab
              ? activeSection === 'preview' && activeWorkspaceTab === link.workspaceTab
              : activeSection === link.sectionId;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#0F5C4C]' : 'text-[#3D524B] hover:text-[#13201C]'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#0F5C4C]/25 bg-[#0F5C4C]/10"
                  />
                ) : null}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#get-started"
            className="hidden min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#0F5C4C] px-4 text-xs font-semibold text-[#FAF7F2] transition-all hover:bg-[#0B473B] sm:inline-flex"
          >
            <span>Early Access</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#13201C]/15 bg-white text-[#13201C] transition-colors hover:border-[#0F5C4C] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#13201C]/10 bg-[#FAF7F2] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => handleNavClick(link)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium text-[#13201C] transition-colors hover:bg-[#0F5C4C]/10 hover:text-[#0F5C4C]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0F5C4C]" aria-hidden="true" />
                </a>
              ))}
              <a
                href="#get-started"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#0F5C4C] px-4 text-sm font-semibold text-[#FAF7F2]"
              >
                <span>Early Access</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
