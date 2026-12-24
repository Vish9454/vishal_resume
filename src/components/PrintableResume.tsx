import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  ExportOptions,
  GITHUB_SKILLSOFT_URL,
  LEARNING_SKILLS,
  RESUME_PROFILE,
  SKILL_GROUPS,
} from '../data/resumeData';

interface PrintableResumeProps {
  options: ExportOptions;
}

export function PrintableResume({ options }: PrintableResumeProps) {
  const certs = CERTIFICATIONS_LIST.filter(
    (c) => c.source === 'pdf' || options.includeExtraGithubCerts
  ).map((c) => {
    if (c.issuer === 'Skillsoft' && !options.usePdfSkillsoftBadge) {
      return { ...c, url: GITHUB_SKILLSOFT_URL };
    }
    return c;
  });

  const education = EDUCATION_LIST.filter(
    (e) => !e.isSchool || options.includeSchoolGrades
  );

  return (
    <div className="print-only-resume text-[#0F172A] font-sans">
      {/* Header */}
      <div className="border-b border-[#0F172A] pb-2.5 mb-3">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-[22pt] font-bold tracking-tight text-[#0F172A] leading-none">
            {RESUME_PROFILE.name}
          </h1>
          <span className="text-[9pt] text-[#334155]">
            {RESUME_PROFILE.cityShort}
          </span>
        </div>
        <p className="text-[10.5pt] font-semibold text-[#1E40AF] mt-1">
          {RESUME_PROFILE.title} · {RESUME_PROFILE.company}
        </p>
        <p className="text-[8.5pt] text-[#334155] mt-1 flex flex-wrap gap-x-2">
          <a href={`mailto:${RESUME_PROFILE.email}`}>{RESUME_PROFILE.email}</a>
          {options.includePhone && (
            <>
              <span>|</span>
              <span>{RESUME_PROFILE.phone}</span>
            </>
          )}
          <span>|</span>
          <a href={RESUME_PROFILE.linkedinUrl}>LinkedIn</a>
          <span>|</span>
          <a href={RESUME_PROFILE.githubUrl}>GitHub</a>
          <span>|</span>
          <a href={RESUME_PROFILE.portfolioUrl}>Portfolio</a>
        </p>
      </div>

      {/* Summary */}
      <section className="mb-3">
        <h2 className="text-[9.5pt] font-bold tracking-wider uppercase text-[#0F172A] border-b border-[#CBD5E1] pb-0.5 mb-1.5">
          Summary
        </h2>
        <p className="text-[8.8pt] leading-[1.42] text-[#1E293B]">
          {RESUME_PROFILE.summaryTemplate(options.experienceLabel)}
        </p>
      </section>

      {/* Experience */}
      <section className="mb-3">
        <h2 className="text-[9.5pt] font-bold tracking-wider uppercase text-[#0F172A] border-b border-[#CBD5E1] pb-0.5 mb-1.5">
          Experience
        </h2>
        <div className="space-y-2.5">
          {EXPERIENCE_LIST.map((role) => (
            <div key={role.id} className="print-break-inside-avoid">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[9.5pt] font-bold text-[#0F172A]">
                  {role.company}{' '}
                  <span className="font-medium text-[#334155]">
                    — {role.role}
                  </span>
                </p>
                <span className="text-[8.2pt] font-mono text-[#475569] shrink-0">
                  {role.period}
                </span>
              </div>
              <p className="text-[8.2pt] text-[#475569] italic mb-0.5">
                {role.domain} · {role.location}
              </p>
              <ul className="list-disc pl-4 space-y-0.5 text-[8.5pt] leading-[1.36] text-[#1E293B]">
                {role.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-3 print-break-inside-avoid">
        <h2 className="text-[9.5pt] font-bold tracking-wider uppercase text-[#0F172A] border-b border-[#CBD5E1] pb-0.5 mb-1.5">
          Technical Skills
        </h2>
        <div className="space-y-1 text-[8.4pt] leading-[1.35]">
          {SKILL_GROUPS.map((group) => (
            <p key={group.title} className="text-[#1E293B]">
              <strong className="text-[#0F172A]">{group.title}:</strong>{' '}
              {group.items.join(', ')}
            </p>
          ))}
          <div className="pt-1">
            <p className="text-[#0F172A] font-bold">
              {LEARNING_SKILLS.title} ({LEARNING_SKILLS.subtitle}):
            </p>
            <ul className="list-disc pl-4 space-y-0.5 text-[8.2pt] leading-[1.35] text-[#1E293B] mt-0.5">
              {LEARNING_SKILLS.items.map((item) => (
                <li key={item.label}>{item.text}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <div className="grid grid-cols-2 gap-5 print-break-inside-avoid">
        <section>
          <h2 className="text-[9.5pt] font-bold tracking-wider uppercase text-[#0F172A] border-b border-[#CBD5E1] pb-0.5 mb-1.5">
            Education
          </h2>
          <div className="space-y-1.5">
            {education.map((ed) => (
              <div key={ed.degree}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[8.6pt] font-bold text-[#0F172A]">
                    {ed.degree}
                  </p>
                  <span className="text-[7.8pt] font-mono text-[#475569] shrink-0">
                    {ed.period}
                  </span>
                </div>
                <p className="text-[8.2pt] text-[#334155]">
                  {ed.institution} · {ed.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[9.5pt] font-bold tracking-wider uppercase text-[#0F172A] border-b border-[#CBD5E1] pb-0.5 mb-1.5">
            Certifications
          </h2>
          <ul className="space-y-1 text-[8.3pt] text-[#1E293B]">
            {certs.map((cert) => (
              <li key={`${cert.issuer}-${cert.name}`}>
                <a href={cert.url} className="font-semibold text-[#0F172A]">
                  {cert.name}
                </a>{' '}
                <span className="text-[#475569]">({cert.issuer})</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
