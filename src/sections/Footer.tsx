import { BrandMark } from '../components/BrandMark';

const FOOTER_LINKS = [
  { label: '3D University Orrery', href: '#top' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#capabilities' },
  { label: 'Workspace Preview', href: '#preview' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-slate-400/12 bg-[#02050E] py-14 text-[#CBD5E1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark size={32} />
              <span className="font-display text-base font-semibold text-[#F8FAFC]">
                CSC Scholarship Agent
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              An interactive Chinese Government Scholarship and university preparation workspace
              designed to help international students organize their applications.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-meta text-xs font-semibold tracking-[0.14em] text-[#F8FAFC] uppercase">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono-meta text-xs font-semibold tracking-[0.14em] text-[#F8FAFC] uppercase">
              Workspace Notice
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Local frontend demonstration — no personal data is transmitted, and no automated
              emails or portal submissions are sent.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-400/12 pt-6 text-xs leading-relaxed text-[#94A3B8] sm:flex-row sm:items-center">
          <p className="max-w-3xl">
            <strong className="text-[#CBD5E1]">Disclaimer:</strong> CSC Scholarship Agent is an
            independent preparation workspace and is not affiliated with or endorsed by the China
            Scholarship Council (CSC) or any listed university. All workspace entries are
            illustrative demonstration data; verify requirements and deadlines on official portals.
          </p>
          <span className="font-mono-meta shrink-0 text-[11px] text-[#94A3B8]">
            Eyes on China Scholarships · Frontend Demo
          </span>
        </div>
      </div>
    </footer>
  );
}
