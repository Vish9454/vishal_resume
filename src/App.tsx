import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  ExportOptions,
  LEARNING_SKILLS,
  RESUME_PROFILE,
  SKILL_GROUPS,
} from './data/resumeData';
import { CompanyLogo } from './components/CompanyLogo';
import { PrintableResume } from './components/PrintableResume';

const PRINT_OPTIONS: ExportOptions = {
  includePhone: true,
  includeSchoolGrades: true,
  includeExtraGithubCerts: true,
  experienceLabel: '10+ years',
  includeProfilePhoto: true,
  usePdfSkillsoftBadge: true,
};

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function App() {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [profileImgError, setProfileImgError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeRole = EXPERIENCE_LIST[activeRoleIdx];

  const handlePrevRole = () => {
    setActiveRoleIdx((i) => (i - 1 + EXPERIENCE_LIST.length) % EXPERIENCE_LIST.length);
  };

  const handleNextRole = () => {
    setActiveRoleIdx((i) => (i + 1) % EXPERIENCE_LIST.length);
  };

  const profileRows = [
    { label: 'Name', value: RESUME_PROFILE.name },
    { label: 'Gender', value: RESUME_PROFILE.gender },
    { label: 'Experience', value: PRINT_OPTIONS.experienceLabel },
    { label: 'Company', value: `${RESUME_PROFILE.company}, Pune` },
    { label: 'Designation', value: RESUME_PROFILE.title },
    { label: 'Location', value: RESUME_PROFILE.location },
    { label: 'E-mail', value: RESUME_PROFILE.email, href: `mailto:${RESUME_PROFILE.email}` },
    {
      label: 'Phone',
      value: RESUME_PROFILE.phone,
      href: `tel:${RESUME_PROFILE.phone.replace(/\s+/g, '')}`,
    },
  ];

  return (
    <>
      <div className="no-print min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* Sticky 3-zone header: transparent over hero, crisp white on scroll */}
        <header
          className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
            scrolled
              ? 'border-b border-[#E2E8F0] bg-white/95 text-[#0F172A] shadow-sm backdrop-blur-md'
              : 'bg-transparent text-white'
          }`}
        >
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
            <a
              href="#top"
              className="font-script text-[1.75rem] font-semibold leading-none tracking-wide whitespace-nowrap shrink-0"
            >
              {RESUME_PROFILE.name}
            </a>

            <nav
              className={`hidden items-center gap-7 text-sm font-medium md:flex ${
                scrolled ? 'text-[#475569]' : 'text-white/90'
              }`}
              aria-label="Primary"
            >
              <a
                href="#about"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#00B4D9] hover:underline hover:underline-offset-4"
              >
                About
              </a>
              <a
                href="#experience"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#00B4D9] hover:underline hover:underline-offset-4"
              >
                Experience
              </a>
              <a
                href="#skills"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#00B4D9] hover:underline hover:underline-offset-4"
              >
                Skills
              </a>
              <a
                href="#credentials"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#00B4D9] hover:underline hover:underline-offset-4"
              >
                Certifications
              </a>
              <a
                href="#education"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#00B4D9] hover:underline hover:underline-offset-4"
              >
                Education
              </a>
            </nav>

            <div className="flex items-center md:hidden shrink-0">
              <button
                type="button"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className={`flex h-11 w-11 items-center justify-center rounded-lg border ${
                  scrolled
                    ? 'border-[#CBD5E1] bg-white text-[#0F172A]'
                    : 'border-white/30 bg-white/10 text-white'
                }`}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="border-b border-[#E2E8F0] bg-white px-6 py-4 text-[#0F172A] shadow-lg md:hidden">
              <div className="flex flex-col gap-2 text-sm font-medium">
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2">
                  About
                </a>
                <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="py-2">
                  Experience
                </a>
                <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="py-2">
                  Skills
                </a>
                <a href="#credentials" onClick={() => setMobileMenuOpen(false)} className="py-2">
                  Certifications
                </a>
                <a href="#education" onClick={() => setMobileMenuOpen(false)} className="py-2">
                  Education
                </a>
              </div>
            </div>
          )}
        </header>

        <main id="top">
          {/* Full-Bleed Hero Banner */}
          <section className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-[#0B1622] px-6 pt-20 pb-16 text-center text-white md:min-h-[620px]">
            {!heroImgError ? (
              <img
                src={`${import.meta.env.BASE_URL}assets/hero-area.jpg`}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#0B1622] via-[#102A3A] to-[#083344]"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#07111C]/75 via-[#07111C]/65 to-[#07111C]/88"
            />

            <div className="relative z-10 mx-auto max-w-3xl">
              <p className="font-script text-[clamp(2rem,4vw,2.75rem)] font-medium leading-none text-[#38BDF8]">
                Hi, this is
              </p>
              <h1 className="mt-3 text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[1.05] tracking-tight text-white">
                {RESUME_PROFILE.name}
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base font-medium text-white/85 md:text-lg">
                {RESUME_PROFILE.title} · {RESUME_PROFILE.company}
              </p>

              <div className="mt-8 flex items-center justify-center gap-4">
                <a
                  href={RESUME_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0A66C2] shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#0A66C2] hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={RESUME_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#0F172A] hover:text-white"
                >
                  <GithubMark className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${RESUME_PROFILE.email}`}
                  aria-label={`Email ${RESUME_PROFILE.email}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0891B2] shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#00B4D9] hover:text-white"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            <a
              href="#about"
              aria-label="Scroll to About section"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 transition-colors hover:text-[#38BDF8]"
            >
              <ChevronDown className="h-6 w-6" />
            </a>
          </section>

          {/* 1. About / Profile Section */}
          <section id="about" className="bg-white py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr] md:gap-12">
                <div className="flex flex-col">
                  <div className="h-80 w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 shadow-sm md:h-full md:min-h-[420px]">
                    {!profileImgError ? (
                      <img
                        src={`${import.meta.env.BASE_URL}assets/vishal.jpg`}
                        alt={RESUME_PROFILE.name}
                        referrerPolicy="no-referrer"
                        onError={() => setProfileImgError(true)}
                        className="h-full w-full rounded-xl object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#ECFEFF] text-5xl font-bold text-[#0891B2]">
                        VS
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-[#0F172A]">
                    Hello All!
                  </h2>
                  <div className="mt-4 max-w-[70ch] space-y-3 text-[15.5px] leading-[1.72] text-[#475569]">
                    {RESUME_PROFILE.summaryParagraphs(PRINT_OPTIONS.experienceLabel).map(
                      (para, idx) => (
                        <p key={idx}>{para}</p>
                      )
                    )}
                  </div>

                  <dl className="mt-7 divide-y divide-[#EEF2F6] border-t border-b border-[#EEF2F6]">
                    {profileRows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[150px_1fr] sm:items-baseline"
                      >
                        <dt className="text-sm font-semibold text-[#0F172A]">
                          {row.label}
                        </dt>
                        <dd className="text-sm text-[#475569]">
                          {row.href ? (
                            <a
                              href={row.href}
                              className="font-medium text-[#0891B2] hover:underline hover:underline-offset-4"
                            >
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Interactive Tabbed Experience Section */}
          <section
            id="experience"
            className="border-t border-b border-[#E2E8F0] bg-[#F1F5F9]/75 py-16 md:py-20"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] md:text-[2.1rem]">
                  Experience
                </h2>
                <div className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#00B4D9]" />
                <p className="mt-3 text-sm text-[#475569]">
                  Select a company tab or use the arrows to browse all 6 roles.
                </p>
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <div className="flex items-center justify-between gap-2 bg-[#00B4D9] px-2 text-white">
                  <button
                    type="button"
                    onClick={handlePrevRole}
                    aria-label="Previous company"
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <div
                    role="tablist"
                    aria-label="Work experience companies"
                    className="flex flex-1 items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none]"
                  >
                    {EXPERIENCE_LIST.map((role, idx) => {
                      const isActive = idx === activeRoleIdx;
                      return (
                        <button
                          key={role.id}
                          role="tab"
                          type="button"
                          aria-selected={isActive}
                          onClick={() => setActiveRoleIdx(idx)}
                          className={`relative shrink-0 whitespace-nowrap rounded-lg px-4 py-3 text-xs font-semibold tracking-wide transition-colors sm:text-[13px] ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'text-white/85 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {role.company}
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-white"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextRole}
                    aria-label="Next company"
                    className="flex h-11 w-10 shrink-0 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <div
                  key={activeRole.id}
                  role="tabpanel"
                  className="tab-panel-animate p-7 md:p-10"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-start">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                        {activeRole.company}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-[#0891B2]">
                        {activeRole.role}
                      </p>
                      <p className="mt-1.5 text-sm text-[#64748B]">
                        {activeRole.domain}
                      </p>
                    </div>
                    <div className="flex flex-col text-sm text-[#475569] md:items-end md:text-right">
                      <p className="font-mono font-medium text-[#0F172A] tabular-nums">
                        {activeRole.period}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        {activeRole.location}
                      </p>
                      <div className="mt-3 flex items-center md:justify-end">
                        <CompanyLogo companyId={activeRole.id} />
                      </div>
                    </div>
                  </div>

                  <ul className="mt-6 list-disc space-y-2.5 pl-5 text-[15px] leading-[1.7] text-[#334155]">
                    {activeRole.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-[#EEF2F6] pt-4 text-xs leading-relaxed text-[#64748B]">
                    <span className="font-semibold text-[#0F172A]">Stack: </span>
                    {activeRole.technologies.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Technical Skills — Symmetric 3×2 Grid */}
          <section id="skills" className="bg-white py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-10 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00B4D9] text-white shadow-sm">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] md:text-3xl">
                    Technical Skills
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                  >
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      {group.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-[#475569]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 md:p-7">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <h3 className="text-base font-bold text-[#0F172A]">
                    {LEARNING_SKILLS.title}
                  </h3>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <span className="text-sm font-medium text-[#0891B2]">
                    {LEARNING_SKILLS.subtitle}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-6 divide-y divide-[#E2E8F0] md:grid-cols-2 md:divide-x md:divide-y-0">
                  {LEARNING_SKILLS.items.map((item, idx) => (
                    <div
                      key={item.label}
                      className={idx === 1 ? 'pt-5 md:pl-6 md:pt-0' : ''}
                    >
                      <h4 className="text-sm font-semibold text-[#0F172A]">
                        {item.label}
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-[#475569]">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. Certifications — Priority-Ordered Symmetric 2×3 Grid */}
          <section
            id="credentials"
            className="border-t border-b border-[#E2E8F0] bg-[#F1F5F9]/75 py-16 md:py-20"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="mb-10 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00B4D9] text-white shadow-sm">
                  <Award className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] md:text-3xl">
                  Certifications
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {CERTIFICATIONS_LIST.map((cert) => (
                  <a
                    key={`${cert.issuer}-${cert.name}`}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white px-6 py-5 transition-colors hover:border-[#00B4D9]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#0891B2]">
                        {cert.name}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        {cert.issuer}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#0891B2]" />
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Education & Beyond Work — Balanced 2-Column Row */}
          <section id="education" className="bg-white py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
                {/* Left: Education Timeline */}
                <div className="flex flex-col">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00B4D9] text-white shadow-sm">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                      Education
                    </h2>
                  </div>

                  <div className="relative flex flex-1 flex-col justify-between gap-4 pl-7 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-[2px] before:bg-[#E2E8F0]">
                    {EDUCATION_LIST.map((ed) => (
                      <div key={ed.degree} className="relative flex-1">
                        <span
                          aria-hidden="true"
                          className="absolute top-6 -left-[13px] h-3 w-3 rounded-full border-2 border-[#00B4D9] bg-white"
                        />
                        <div className="h-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                          <h3 className="text-base font-semibold text-[#0F172A]">
                            {ed.degree}
                          </h3>
                          <p className="mt-1 font-mono text-xs font-medium text-[#0891B2] tabular-nums">
                            {ed.period}
                          </p>
                          <p className="mt-1.5 text-sm text-[#475569]">
                            {ed.institution}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">
                            {ed.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Areas of Focus & Activities */}
                <div className="flex flex-col">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00B4D9] text-white shadow-sm">
                      <Compass className="h-5 w-5" />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                      Interests &amp; Activities
                    </h2>
                  </div>

                  <div className="flex flex-1 flex-col gap-4">
                    <div className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        Areas of Focus
                      </h3>
                      <p className="mt-2.5 text-sm leading-7 text-[#475569]">
                        {RESUME_PROFILE.areasOfFocus.join(' · ')}
                      </p>
                    </div>
                    <div className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        Cocurricular Activities
                      </h3>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#475569]">
                        {RESUME_PROFILE.activities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-[#07111C] text-xs text-white/60">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-7 sm:flex-row sm:items-center">
            <span>
              © {new Date().getFullYear()} {RESUME_PROFILE.name} · {RESUME_PROFILE.location}
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={RESUME_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#38BDF8]"
              >
                LinkedIn
              </a>
              <a
                href={RESUME_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#38BDF8]"
              >
                GitHub
              </a>
              <a
                href={`mailto:${RESUME_PROFILE.email}`}
                className="transition-colors hover:text-[#38BDF8]"
              >
                {RESUME_PROFILE.email}
              </a>
            </div>
          </div>
        </footer>
      </div>

      <PrintableResume options={PRINT_OPTIONS} />
    </>
  );
}
