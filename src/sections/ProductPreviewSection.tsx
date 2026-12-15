import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  Compass,
  Building2,
  ShieldCheck,
  UserSearch,
  Mail,
  FolderCheck,
  Check,
  Copy,
  AlertCircle,
  LockKeyhole,
  Paperclip,
  Search,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionHeader } from '../components/SectionHeader';
import { SampleBadge } from '../components/SampleBadge';
import {
  DEMO_SCHOLARSHIPS,
  DEMO_UNIVERSITIES,
  DEMO_ELIGIBILITY_CRITERIA,
  DEMO_PROFESSORS,
  DEMO_EMAIL_TEMPLATES,
  DEMO_DOCUMENTS,
  UNIVERSITY_READINESS_CHECKS,
  type WorkspaceTabId,
} from '../data/workspaceDemo';

const TABS: { id: WorkspaceTabId; label: string; icon: typeof Compass }[] = [
  { id: 'scholarships', label: 'Scholarships', icon: Compass },
  { id: 'universities', label: 'Universities', icon: Building2 },
  { id: 'eligibility', label: 'Eligibility', icon: ShieldCheck },
  { id: 'professors', label: 'Professors', icon: UserSearch },
  { id: 'email', label: 'Email Draft', icon: Mail },
  { id: 'documents', label: 'Documents', icon: FolderCheck },
];

interface ProductPreviewSectionProps {
  activeTab: WorkspaceTabId;
  onTabChange: (tab: WorkspaceTabId) => void;
}

export function ProductPreviewSection({
  activeTab,
  onTabChange,
}: ProductPreviewSectionProps) {
  const [trackFilter, setTrackFilter] = useState<'ALL' | 'Government' | 'Joint Degree' | 'University'>('ALL');
  const [scholarshipQuery, setScholarshipQuery] = useState<string>('');
  const [professorQuery, setProfessorQuery] = useState<string>('');
  const [selectedUniId, setSelectedUniId] = useState<string>(DEMO_UNIVERSITIES[0].id);

  const [eligibilityState, setEligibilityState] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(DEMO_ELIGIBILITY_CRITERIA.map((c) => [c.id, c.defaultMet]))
  );

  const [emailTemplateId, setEmailTemplateId] = useState<'alignment' | 'inquiry' | 'followup'>('alignment');
  const [humanApproved, setHumanApproved] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [templateLoading, setTemplateLoading] = useState<boolean>(false);
  const loadingTimer = useRef<number | undefined>(undefined);
  const tabRefs = useRef<Record<WorkspaceTabId, HTMLButtonElement | null>>({
    scholarships: null,
    universities: null,
    eligibility: null,
    professors: null,
    email: null,
    documents: null,
  });

  useEffect(() => () => window.clearTimeout(loadingTimer.current), []);

  const [docState, setDocState] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(DEMO_DOCUMENTS.map((d) => [d.id, d.defaultReady]))
  );

  const filteredScholarships = DEMO_SCHOLARSHIPS.filter((s) => {
    const matchesTrack = trackFilter === 'ALL' || s.track === trackFilter;
    const q = scholarshipQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.country.toLowerCase().includes(q) ||
      s.degreeScope.toLowerCase().includes(q) ||
      s.fundingHighlights.some((h) => h.toLowerCase().includes(q));
    return matchesTrack && matchesQuery;
  });

  const filteredProfessors = DEMO_PROFESSORS.filter((p) => {
    const q = professorQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.university.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q) ||
      p.researchFocus.some((topic) => topic.toLowerCase().includes(q))
    );
  });

  const selectedUniversity =
    DEMO_UNIVERSITIES.find((u) => u.id === selectedUniId) ?? DEMO_UNIVERSITIES[0];

  const metCriteriaCount = Object.values(eligibilityState).filter(Boolean).length;
  const eligibilityPct = Math.round((metCriteriaCount / DEMO_ELIGIBILITY_CRITERIA.length) * 100);

  const readyDocsCount = Object.values(docState).filter(Boolean).length;
  const docsPct = Math.round((readyDocsCount / DEMO_DOCUMENTS.length) * 100);

  const activeEmail =
    DEMO_EMAIL_TEMPLATES.find((t) => t.id === emailTemplateId) ?? DEMO_EMAIL_TEMPLATES[0];

  const handleCopyDraft = async () => {
    if (!humanApproved) return;
    try {
      await navigator.clipboard.writeText(`Subject: ${activeEmail.subject}\n\n${activeEmail.body}`);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    window.setTimeout(() => setCopyStatus('idle'), 2200);
  };

  const selectTemplate = (id: 'alignment' | 'inquiry' | 'followup') => {
    if (id === emailTemplateId) return;
    setEmailTemplateId(id);
    setHumanApproved(false);
    setCopyStatus('idle');
    setTemplateLoading(true);
    window.clearTimeout(loadingTimer.current);
    loadingTimer.current = window.setTimeout(() => setTemplateLoading(false), 320);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = TABS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = TABS[nextIndex];
    onTabChange(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <section
      id="preview"
      className="relative border-b border-[#13201C]/10 bg-[#F2ECE1] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Interactive Workspace"
            title="Try the workspace right here."
            description="Filter tracks, check eligibility, inspect sample labs, and test the human-approved email studio."
            accentColor="cyan"
          />
          <div className="shrink-0">
            <SampleBadge label="Interactive Frontend Demo · Sample Data" />
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[24px] border border-[#0F5C4C]/35 bg-[#0D241F] text-[#FAF7F2] shadow-[0_28px_72px_rgba(13,36,31,0.22)]">
          <div className="border-b border-[#FAF7F2]/12 bg-[#081714] px-4 pt-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/55" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/65" />
                </div>
                <span className="font-mono-meta text-xs text-[#CBD5E1]">
                  scholarshipflow-ai-workspace
                </span>
                <span className="font-mono-meta rounded-md border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2 py-0.5 text-[10px] font-medium text-[#38BDF8]">
                  Sample Cycle
                </span>
              </div>
              <div className="font-mono-meta flex items-center gap-2 text-[11px]">
                <span className="rounded-full border border-[#34D399]/30 bg-[#34D399]/10 px-2.5 py-0.5 text-[#34D399]">
                  Eligibility {eligibilityPct}%
                </span>
                <span className="rounded-full border border-[#F5C451]/30 bg-[#F5C451]/10 px-2.5 py-0.5 text-[#F5C451]">
                  Dossier {docsPct}%
                </span>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Workspace preview modules"
              className="workspace-scroll -mx-1 flex gap-1.5 overflow-x-auto pb-3"
            >
              {TABS.map((tab, index) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    onClick={() => onTabChange(tab.id)}
                    className={`relative inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      isActive
                        ? 'text-[#F8FAFC]'
                        : 'text-[#94A3B8] hover:bg-white/5 hover:text-[#CBD5E1]'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="preview-active-tab"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-xl border border-[#38BDF8]/40 bg-[#0E1C3A]"
                      />
                    ) : null}
                    <Icon className="relative z-10 h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'scholarships' ? (
                <motion.div
                  key="scholarships"
                  role="tabpanel"
                  id="panel-scholarships"
                  aria-labelledby="tab-scholarships"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                        International Scholarship Programs (Sample Overview)
                      </h3>
                      <p className="text-xs text-[#94A3B8] sm:text-sm">
                        Filter by program type or search by country to compare funding scope.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="relative block">
                        <span className="sr-only">Filter scholarship tracks</span>
                        <Search
                          className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={scholarshipQuery}
                          onChange={(e) => setScholarshipQuery(e.target.value)}
                          placeholder="Filter tracks..."
                          className="min-h-[38px] w-44 rounded-full border border-slate-400/20 bg-[#040915] pr-3 pl-8 text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none sm:w-48"
                        />
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {(['ALL', 'Government', 'Joint Degree', 'University'] as const).map((filter) => (
                          <button
                            key={filter}
                            type="button"
                            onClick={() => setTrackFilter(filter)}
                            className={`min-h-[38px] rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                              trackFilter === filter
                                ? 'border-[#38BDF8]/55 bg-[#38BDF8]/15 text-[#38BDF8]'
                                : 'border-slate-400/20 bg-[#040915] text-[#CBD5E1] hover:border-slate-400/40'
                            }`}
                          >
                            {filter === 'ALL' ? 'All Programs' : filter}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {filteredScholarships.length === 0 ? (
                      <div className="col-span-full rounded-xl border border-slate-400/15 bg-[#040915] p-6 text-center text-sm text-[#94A3B8]">
                        No sample tracks matched &ldquo;{scholarshipQuery}&rdquo;. Try clearing the
                        search filter.
                      </div>
                    ) : null}
                    {filteredScholarships.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between rounded-xl border border-slate-400/15 bg-[#0A1328]/90 p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-meta rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 text-[11px] text-[#38BDF8]">
                              {item.track}
                            </span>
                            <span className="font-mono-meta text-[11px] text-[#F5C451]">
                              {item.statusTag}
                            </span>
                          </div>
                          <h4 className="font-display mt-3 text-base font-semibold text-[#F8FAFC]">
                            {item.name}
                          </h4>
                          <p className="mt-1 text-xs text-[#94A3B8]">
                            {item.country} · {item.degreeScope}
                          </p>

                          <ul className="mt-4 space-y-2">
                            {item.fundingHighlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2 text-xs text-[#CBD5E1]"
                              >
                                <Check
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-5 border-t border-slate-400/12 pt-3 text-[11px] text-[#94A3B8]">
                          Typical window:{' '}
                          <span className="text-[#CBD5E1]">{item.typicalWindow}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : null}

              {activeTab === 'universities' ? (
                <motion.div
                  key="universities"
                  role="tabpanel"
                  id="panel-universities"
                  aria-labelledby="tab-universities"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 gap-5 lg:grid-cols-12"
                >
                  <div className="space-y-2.5 lg:col-span-5">
                    <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                      University Discovery (Sample List)
                    </h3>
                    <p className="text-xs text-[#94A3B8]">
                      Select a university profile to inspect application portal, country, and
                      graduate admission notes.
                    </p>
                    <div className="mt-3 space-y-2">
                      {DEMO_UNIVERSITIES.map((uni) => {
                        const selected = uni.id === selectedUniversity.id;
                        return (
                          <button
                            key={uni.id}
                            type="button"
                            onClick={() => setSelectedUniId(uni.id)}
                            className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                              selected
                                ? 'border-[#38BDF8]/50 bg-[#0E1C3A] text-[#F8FAFC]'
                                : 'border-slate-400/14 bg-[#0A1328]/80 text-[#CBD5E1] hover:border-slate-400/35'
                            }`}
                          >
                            <div>
                              <div className="text-sm font-semibold text-[#F8FAFC]">{uni.name}</div>
                              <div className="text-xs text-[#94A3B8]">
                                {uni.city}, {uni.country}
                              </div>
                            </div>
                            <span className="font-mono-meta rounded-md bg-[#040915] px-2 py-1 text-[11px] text-[#38BDF8]">
                              {uni.portalCode}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-400/16 bg-[#0A1328]/90 p-5 sm:p-6 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/12 pb-4">
                      <div>
                        <span className="font-mono-meta text-[11px] text-[#38BDF8] uppercase">
                          Portal: {selectedUniversity.portalCode} · {selectedUniversity.city},{' '}
                          {selectedUniversity.country}
                        </span>
                        <h4 className="font-display mt-1 text-xl font-semibold text-[#F8FAFC]">
                          {selectedUniversity.name}
                        </h4>
                      </div>
                      <SampleBadge label="Illustrative Profile" />
                    </div>

                    <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-lg border border-slate-400/12 bg-[#0E1C3A]/60 p-3.5">
                        <dt className="font-mono-meta text-[11px] text-[#94A3B8] uppercase">
                          Funding Routes Supported
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#F8FAFC]">
                          {selectedUniversity.trackSupported}
                        </dd>
                      </div>
                      <div className="rounded-lg border border-slate-400/12 bg-[#0E1C3A]/60 p-3.5">
                        <dt className="font-mono-meta text-[11px] text-[#94A3B8] uppercase">
                          Sample Window
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#F5C451]">
                          {selectedUniversity.deadlineNote}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <div className="font-mono-meta text-[11px] text-[#94A3B8] uppercase">
                        Sample English-Taught Master&apos;s Disciplines
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedUniversity.englishPrograms.map((prog) => (
                          <span
                            key={prog}
                            className="rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-3 py-1 text-xs text-[#CBD5E1]"
                          >
                            {prog}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-slate-400/15 bg-[#040915] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                          Four checks before a recommendation
                        </h4>
                        <span className="font-mono-meta text-[10px] text-[#F5C451] uppercase">
                          Official verification required
                        </span>
                      </div>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {UNIVERSITY_READINESS_CHECKS.map((check, index) => (
                          <li
                            key={check.id}
                            className="flex items-start gap-2.5 rounded-lg border border-slate-400/10 bg-[#0A1328] p-3"
                          >
                            <span className="font-mono-meta mt-0.5 text-[10px] text-[#38BDF8]">
                              0{index + 1}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-xs font-medium text-[#F8FAFC]">
                                {check.title}
                              </span>
                              <span className="mt-1 block text-[11px] leading-relaxed text-[#94A3B8]">
                                {check.detail}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-400/15 bg-[#040915] p-3.5 text-xs text-[#CBD5E1]">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Supervisor &amp; Admission Note:</strong>{' '}
                        {selectedUniversity.supervisorNote}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : null}

              {activeTab === 'eligibility' ? (
                <motion.div
                  key="eligibility"
                  role="tabpanel"
                  id="panel-eligibility"
                  aria-labelledby="tab-eligibility"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/12 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                        Interactive Eligibility Checklist (Master&apos;s Track)
                      </h3>
                      <p className="text-xs text-[#94A3B8] sm:text-sm">
                        Toggle items below to preview how the workspace tracks applicant readiness.
                      </p>
                    </div>
                    <span className="font-mono-meta text-sm font-semibold text-[#34D399]">
                      {metCriteriaCount} / {DEMO_ELIGIBILITY_CRITERIA.length} Checked (
                      {eligibilityPct}%)
                    </span>
                  </div>

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: eligibilityPct / 100 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: '0% 50%' }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#34D399]"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {DEMO_ELIGIBILITY_CRITERIA.map((crit) => {
                      const checked = Boolean(eligibilityState[crit.id]);
                      return (
                        <button
                          key={crit.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() =>
                            setEligibilityState((prev) => ({
                              ...prev,
                              [crit.id]: !prev[crit.id],
                            }))
                          }
                          className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                            checked
                              ? 'border-[#34D399]/40 bg-[#0A1328]'
                              : 'border-slate-400/15 bg-[#040915] hover:border-slate-400/35'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              checked
                                ? 'border-[#34D399] bg-[#34D399] text-[#02050E]'
                                : 'border-slate-500 bg-transparent'
                            }`}
                          >
                            {checked ? <Check className="h-3.5 w-3.5 stroke-[2.5]" /> : null}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[#F8FAFC]">
                                {crit.label}
                              </span>
                              <span className="font-mono-meta text-[10px] text-[#94A3B8] uppercase">
                                {crit.category}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                              {crit.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {activeTab === 'professors' ? (
                <motion.div
                  key="professors"
                  role="tabpanel"
                  id="panel-professors"
                  aria-labelledby="tab-professors"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                        Supervisor Alignment Cards (Sample Profiles)
                      </h3>
                      <p className="text-xs text-[#94A3B8] sm:text-sm">
                        Sample profiles illustrate how departments and labs are matched to an
                        applicant&apos;s research focus.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="relative block">
                        <span className="sr-only">Search sample professors or research focus</span>
                        <Search
                          className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={professorQuery}
                          onChange={(e) => setProfessorQuery(e.target.value)}
                          placeholder="Search lab or topic..."
                          className="min-h-[38px] w-44 rounded-full border border-slate-400/20 bg-[#040915] pr-3 pl-8 text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none sm:w-52"
                        />
                      </label>
                      <SampleBadge label="Illustrative Profiles" />
                    </div>
                  </div>

                  <p className="mt-4 rounded-lg border border-slate-400/12 bg-[#040915] p-3 text-xs leading-relaxed text-[#94A3B8]">
                    Public faculty email addresses should be included only when found on an official
                    university profile, with that source recorded. No contact details are fabricated
                    or represented as verified in this sample.
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {filteredProfessors.length === 0 ? (
                      <div className="col-span-full rounded-xl border border-slate-400/15 bg-[#040915] p-6 text-center text-sm text-[#94A3B8]">
                        No sample supervisor profiles matched &ldquo;{professorQuery}&rdquo;.
                      </div>
                    ) : null}
                    {filteredProfessors.map((prof) => {
                      const initials =
                        prof.id === 'prof-weber' ? 'LW' : prof.id === 'prof-tanaka' ? 'HT' : 'LC';
                      return (
                        <div
                          key={prof.id}
                          className="flex flex-col justify-between rounded-xl border border-slate-400/15 bg-[#0A1328]/90 p-5"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                aria-hidden="true"
                                className="font-display flex h-9 w-9 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/12 text-xs font-bold text-[#38BDF8]"
                              >
                                {initials}
                              </span>
                              <span className="font-mono-meta rounded-md border border-[#38BDF8]/25 bg-[#040915] px-2 py-0.5 text-[10px] text-[#38BDF8]">
                                {prof.overlapScore}
                              </span>
                            </div>
                            <h4 className="font-display mt-3 text-base font-semibold text-[#F8FAFC]">
                              {prof.name}
                            </h4>
                            <p className="text-xs text-[#CBD5E1]">{prof.title}</p>
                            <p className="mt-1 text-xs text-[#94A3B8]">
                              {prof.university} ({prof.country}) · {prof.department}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {prof.researchFocus.map((topic) => (
                                <span
                                  key={topic}
                                  className="rounded-md border border-slate-400/20 bg-white/5 px-2 py-0.5 text-[11px] text-[#CBD5E1]"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-5 border-t border-slate-400/12 pt-3 text-xs text-[#94A3B8]">
                            Preferred prep:{' '}
                            <span className="text-[#CBD5E1]">{prof.preferredInquiry}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}

              {activeTab === 'email' ? (
                <motion.div
                  key="email"
                  role="tabpanel"
                  id="panel-email"
                  aria-labelledby="tab-email"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                        Outreach Draft Studio
                      </h3>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        Switch sample templates and toggle the human approval gate before copying.
                      </p>
                    </div>

                    <div className="space-y-2">
                      {DEMO_EMAIL_TEMPLATES.map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => selectTemplate(tpl.id)}
                          className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-colors ${
                            emailTemplateId === tpl.id
                              ? 'border-[#38BDF8]/50 bg-[#0E1C3A] text-[#F8FAFC]'
                              : 'border-slate-400/15 bg-[#0A1328] text-[#CBD5E1] hover:border-slate-400/35'
                          }`}
                        >
                          <span>{tpl.label}</span>
                          <span className="font-mono-meta text-[10px] text-[#38BDF8]">SAMPLE</span>
                        </button>
                      ))}
                    </div>

                    <div className="rounded-xl border border-[#F5C451]/35 bg-[#F5C451]/8 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C451]">
                        <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                        <span>Human Review Gate</span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-[#CBD5E1]">
                        {activeEmail.checklist.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C451]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => setHumanApproved((prev) => !prev)}
                        className={`mt-4 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                          humanApproved
                            ? 'border-[#34D399]/50 bg-[#34D399]/15 text-[#34D399]'
                            : 'border-[#F5C451]/50 bg-[#F5C451] text-[#02050E] hover:brightness-105'
                        }`}
                      >
                        {humanApproved ? 'Approved by Applicant ✓' : 'Approve Draft for Copy'}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-slate-400/15 bg-[#040915] p-5 lg:col-span-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/12 pb-3">
                        <span className="text-xs font-medium text-[#CBD5E1]">
                          To: <span className="text-[#94A3B8]">{activeEmail.recipient}</span>
                        </span>
                        <button
                          type="button"
                          disabled={!humanApproved || templateLoading}
                          onClick={handleCopyDraft}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                            humanApproved && !templateLoading
                              ? 'border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8] hover:bg-[#38BDF8]/25'
                              : 'cursor-not-allowed border-slate-700 bg-slate-800/50 text-slate-400'
                          }`}
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span aria-live="polite">
                            {copyStatus === 'copied'
                              ? 'Copied Sample Draft'
                              : copyStatus === 'failed'
                                ? 'Clipboard Unavailable'
                                : humanApproved
                                  ? 'Copy Approved Draft'
                                  : 'Approve First to Copy'}
                          </span>
                        </button>
                      </div>
                      {templateLoading ? (
                        <div
                          className="mt-4 space-y-3"
                          role="status"
                          aria-label="Loading sample template"
                        >
                          <div className="skeleton-line h-4 w-4/5" />
                          <div className="skeleton-line h-3 w-full" />
                          <div className="skeleton-line h-3 w-11/12" />
                          <div className="skeleton-line h-3 w-3/4" />
                        </div>
                      ) : (
                        <>
                          <div className="mt-3 space-y-2 border-b border-slate-400/10 pb-3">
                            <div className="break-words text-xs font-semibold text-[#F8FAFC] sm:text-sm">
                              Subject: {activeEmail.subject}
                            </div>
                            <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-400/15 bg-[#0A1328] px-2.5 py-1 text-[11px] text-[#94A3B8]">
                              <Paperclip className="h-3 w-3 text-[#38BDF8]" aria-hidden="true" />
                              <span>Attachment: CV_Applicant_Sample.pdf · 184 KB</span>
                            </div>
                          </div>
                          <pre className="mt-4 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                            {activeEmail.body}
                          </pre>
                        </>
                      )}
                    </div>
                    <p className="mt-4 border-t border-slate-400/10 pt-3 text-[11px] text-[#94A3B8]">
                      Demonstration preview only — ScholarshipFlow AI never sends emails
                      autonomously.
                    </p>
                  </div>
                </motion.div>
              ) : null}

              {activeTab === 'documents' ? (
                <motion.div
                  key="documents"
                  role="tabpanel"
                  id="panel-documents"
                  aria-labelledby="tab-documents"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/12 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                        Application Dossier &amp; Progress Tracker
                      </h3>
                      <p className="text-xs text-[#94A3B8] sm:text-sm">
                        Toggle document readiness to see live dossier completion in the preview.
                      </p>
                    </div>
                    <span className="font-mono-meta text-sm font-semibold text-[#38BDF8]">
                      {readyDocsCount} / {DEMO_DOCUMENTS.length} Documents Staged ({docsPct}%)
                    </span>
                  </div>

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: docsPct / 100 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: '0% 50%' }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#F5C451]"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {DEMO_DOCUMENTS.map((doc) => {
                      const ready = Boolean(docState[doc.id]);
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          role="checkbox"
                          aria-checked={ready}
                          onClick={() =>
                            setDocState((prev) => ({
                              ...prev,
                              [doc.id]: !prev[doc.id],
                            }))
                          }
                          className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                            ready
                              ? 'border-[#38BDF8]/40 bg-[#0A1328]'
                              : 'border-slate-400/15 bg-[#040915] hover:border-slate-400/35'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              ready
                                ? 'border-[#38BDF8] bg-[#38BDF8] text-[#02050E]'
                                : 'border-slate-500 bg-transparent'
                            }`}
                          >
                            {ready ? <Check className="h-3.5 w-3.5 stroke-[2.5]" /> : null}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[#F8FAFC]">
                                {doc.title}
                              </span>
                              <span className="font-mono-meta text-[10px] text-[#94A3B8]">
                                {doc.formatNote}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#94A3B8]">{doc.requirement}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
