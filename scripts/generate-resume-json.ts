import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  LEARNING_SKILLS,
  RESUME_PROFILE,
  SKILL_GROUPS,
} from '../src/data/resumeData.ts';

interface ResumeDocument {
  id: string;
  section: string;
  title: string;
  text: string;
}

const EXPERIENCE_LABEL = '10+ years';
const totalCompanies = EXPERIENCE_LIST.length;
const previousCompanies = Math.max(0, totalCompanies - 1);

const documents: ResumeDocument[] = [
  {
    id: 'profile',
    section: 'Profile',
    title: `Profile & Summary — ${RESUME_PROFILE.name}`,
    text: [
      `Name: ${RESUME_PROFILE.name}`,
      `Gender: ${RESUME_PROFILE.gender}`,
      `Current Role: ${RESUME_PROFILE.title} at ${RESUME_PROFILE.company}`,
      `Location: ${RESUME_PROFILE.location}`,
      `Experience: ${EXPERIENCE_LABEL}`,
      `Email: ${RESUME_PROFILE.email}`,
      `Phone: ${RESUME_PROFILE.phone}`,
      `LinkedIn: ${RESUME_PROFILE.linkedinUrl}`,
      `GitHub: ${RESUME_PROFILE.githubUrl}`,
      `Portfolio: ${RESUME_PROFILE.mergedRepoUrl}`,
      '',
      ...RESUME_PROFILE.summaryParagraphs(EXPERIENCE_LABEL),
      '',
      `Areas of Focus: ${RESUME_PROFILE.areasOfFocus.join(', ')}.`,
    ].join('\n'),
  },
  {
    id: 'career-overview',
    section: 'Experience',
    title: `Complete Career Timeline — All ${totalCompanies} Companies`,
    text: [
      `${RESUME_PROFILE.name} has worked across ${totalCompanies} companies in total (1 current company + ${previousCompanies} previous companies):`,
      ...EXPERIENCE_LIST.map((exp, idx) => {
        const tag = idx === 0 ? '[Current Role]' : '[Previous Role]';
        return `${idx + 1}. ${exp.company} — ${exp.role} (${exp.period}, ${exp.location}) ${tag}`;
      }),
    ].join('\n'),
  },
  ...EXPERIENCE_LIST.map((exp) => ({
    id: `exp-${exp.id}`,
    section: 'Experience',
    title: `Experience: ${exp.company} — ${exp.role}`,
    text: [
      `Company: ${exp.company}`,
      `Role: ${exp.role}`,
      `Period: ${exp.period}`,
      `Location: ${exp.location}`,
      `Domain: ${exp.domain}`,
      `Overview: ${exp.overview}`,
      'Key Achievements:',
      ...exp.highlights.map((h) => `- ${h}`),
      `Technologies: ${exp.technologies.join(', ')}`,
    ].join('\n'),
  })),
  ...SKILL_GROUPS.map((group, idx) => ({
    id: `skills-${idx}`,
    section: 'Technical Skills',
    title: `Technical Skills: ${group.title}`,
    text: `${group.title}: ${group.items.join(', ')}.`,
  })),
  {
    id: 'learning-genai-llmops',
    section: LEARNING_SKILLS.title,
    title: `${LEARNING_SKILLS.title} — ${LEARNING_SKILLS.subtitle}`,
    text: LEARNING_SKILLS.items.map((item) => `${item.label}: ${item.text}`).join('\n\n'),
  },
  {
    id: 'certifications',
    section: 'Certifications',
    title: 'Certifications (Priority Order)',
    text: CERTIFICATIONS_LIST.map(
      (cert, idx) => `${idx + 1}. ${cert.name} — ${cert.issuer} (${cert.url})`
    ).join('\n'),
  },
  {
    id: 'education',
    section: 'Education',
    title: 'Education',
    text: EDUCATION_LIST.map(
      (edu) => `${edu.degree} — ${edu.institution} (${edu.period}). ${edu.detail}`
    ).join('\n'),
  },
  {
    id: 'activities',
    section: 'Activities',
    title: 'Interests & Activities',
    text: RESUME_PROFILE.activities.map((item) => `- ${item}`).join('\n'),
  },
];

const payload = {
  generatedFrom: 'src/data/resumeData.ts',
  name: RESUME_PROFILE.name,
  role: RESUME_PROFILE.title,
  company: RESUME_PROFILE.company,
  experience: EXPERIENCE_LABEL,
  totalCompanies,
  documents,
};

const outPath = resolve(process.cwd(), 'public/resume.json');
writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf-8');
console.log(`[generate-resume-json] wrote ${documents.length} documents to public/resume.json`);
