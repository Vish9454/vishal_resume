import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Printer,
  X,
} from 'lucide-react';
import {
  ExportOptions,
  RESUME_PROFILE,
  SYNC_CHANGELOG,
} from '../data/resumeData';
import { generateGitHubIndexHtml } from '../utils/generateGitHubHtml';

type ModalTab = 'github' | 'pdf' | 'changelog';

interface SyncExportModalProps {
  isOpen: boolean;
  initialTab?: ModalTab;
  options: ExportOptions;
  onOptionsChange: (next: ExportOptions) => void;
  onClose: () => void;
}

export function SyncExportModal({
  isOpen,
  initialTab = 'github',
  options,
  onOptionsChange,
  onClose,
}: SyncExportModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>(initialTab);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const generatedHtml = useMemo(
    () => generateGitHubIndexHtml(options),
    [options]
  );

  if (!isOpen) return null;

  const handleDownloadHtml = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(generatedHtml);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = generatedHtml;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrintPdf = () => {
    onClose();
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  const toggle = (key: keyof ExportOptions) => {
    const current = options[key];
    if (typeof current === 'boolean') {
      onOptionsChange({ ...options, [key]: !current });
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#0F172A]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Sync to GitHub and export resume"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E6EC] px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
              Sync &amp; Export
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Push the synced resume to{' '}
              <a
                href={RESUME_PROFILE.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0891B2] hover:underline"
              >
                Vish9454/resume
              </a>{' '}
              or save a clean 2-page ATS PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E6EC] text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Segmented tabs */}
        <div className="border-b border-[#E2E6EC] px-6 py-3">
          <div className="inline-flex rounded-lg bg-[#F1F5F9] p-1">
            {(
              [
                { id: 'github', label: 'GitHub index.html' },
                { id: 'pdf', label: '2-Page ATS PDF' },
                { id: 'changelog', label: 'Sync Changelog' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Shared customization controls for GitHub & PDF tabs */}
          {(activeTab === 'github' || activeTab === 'pdf') && (
            <div className="mb-6 rounded-xl border border-[#E2E6EC] bg-[#F7F8FA] p-4">
              <p className="mb-3 text-xs font-semibold text-[#0F172A]">
                Output Preferences
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#334155]">
                  <input
                    type="checkbox"
                    checked={options.includePhone}
                    onChange={() => toggle('includePhone')}
                    className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#1D4ED8]"
                  />
                  <span>Include phone number</span>
                </label>
                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#334155]">
                  <input
                    type="checkbox"
                    checked={options.includeSchoolGrades}
                    onChange={() => toggle('includeSchoolGrades')}
                    className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#1D4ED8]"
                  />
                  <span>Include Class X &amp; XII grades</span>
                </label>
                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#334155]">
                  <input
                    type="checkbox"
                    checked={options.includeExtraGithubCerts}
                    onChange={() => toggle('includeExtraGithubCerts')}
                    className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#1D4ED8]"
                  />
                  <span>Include 2 extra GitHub certs</span>
                </label>
                <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#334155]">
                  <input
                    type="checkbox"
                    checked={options.usePdfSkillsoftBadge}
                    onChange={() => toggle('usePdfSkillsoftBadge')}
                    className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#1D4ED8]"
                  />
                  <span>Use PDF Skillsoft badge ID</span>
                </label>
                {activeTab === 'github' && (
                  <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#334155]">
                    <input
                      type="checkbox"
                      checked={options.includeProfilePhoto}
                      onChange={() => toggle('includeProfilePhoto')}
                      className="mt-1 h-4 w-4 rounded border-[#CBD5E1] accent-[#1D4ED8]"
                    />
                    <span>Show repo portrait (vishal.jpg)</span>
                  </label>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E2E6EC] pt-3">
                <span className="text-xs font-medium text-[#475569]">
                  Total experience label:
                </span>
                <div className="inline-flex rounded-md bg-white p-0.5 border border-[#E2E6EC]">
                  {(['10+ years', '9+ years', '8+ years'] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() =>
                        onOptionsChange({ ...options, experienceLabel: val })
                      }
                      className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                        options.experienceLabel === val
                          ? 'bg-[#0F172A] text-white'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'github' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" />
                  Download index.html
                </button>
                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#15803D]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy HTML
                    </>
                  )}
                </button>
                <a
                  href={RESUME_PROFILE.githubEditIndexUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                >
                  Edit on GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <ol className="space-y-2 border-t border-[#E2E6EC] pt-4 text-sm text-[#334155]">
                <li>
                  <strong className="text-[#0F172A]">1.</strong> Click{' '}
                  <strong>Copy HTML</strong> (or download{' '}
                  <code className="font-mono text-xs text-[#0F172A]">
                    index.html
                  </code>
                  ).
                </li>
                <li>
                  <strong className="text-[#0F172A]">2.</strong> Open{' '}
                  <strong>Edit on GitHub</strong> for{' '}
                  <code className="font-mono text-xs text-[#0F172A]">
                    Vish9454/resume/index.html
                  </code>{' '}
                  and replace the file contents.
                </li>
                <li>
                  <strong className="text-[#0F172A]">3.</strong> Commit directly
                  to <code className="font-mono text-xs text-[#0F172A]">master</code>
                  —GitHub Pages automatically republishes{' '}
                  <code className="font-mono text-xs text-[#0F172A]">
                    vish9454.github.io/resume/
                  </code>{' '}
                  within a minute. It reuses your existing{' '}
                  <code className="font-mono text-xs text-[#0F172A]">
                    assets/img/about/vishal.jpg
                  </code>
                  .
                </li>
              </ol>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0F172A]">
                    Standalone index.html Preview
                  </span>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    {(generatedHtml.length / 1024).toFixed(1)} KB · zero JS libraries
                  </span>
                </div>
                <pre className="max-h-72 overflow-auto rounded-lg border border-[#E2E6EC] bg-[#0F172A] p-4 font-mono text-[11px] leading-relaxed text-[#E2E8F0]">
                  {generatedHtml}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'pdf' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#E2E6EC] bg-white p-5">
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Clean 2-Page ATS-Friendly Print Layout
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Replaces the 4-page bordered PDF with a crisp single-column
                  hierarchy: no outer box border, no emoji glyphs, no orphaned
                  Class X percentage lines, and full categorized Technical
                  Skills for ATS keyword matching.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                  >
                    <Printer className="h-4 w-4" />
                    Print / Save as PDF
                  </button>
                  <a
                    href={`${import.meta.env.BASE_URL}assets/aistudio/Vishal_Singh_latest_6536cb28.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] hover:underline whitespace-nowrap shrink-0"
                  >
                    View original PDF
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="border-t border-[#E2E6EC] pt-4 text-sm text-[#475569]">
                <p className="font-semibold text-[#0F172A] mb-2">
                  Recommended browser print settings
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Destination: Save as PDF</li>
                  <li>Paper size: A4 (Margins: Default)</li>
                  <li>Uncheck “Headers and footers” for a clean edge</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'changelog' && (
            <div className="divide-y divide-[#E2E6EC]">
              {SYNC_CHANGELOG.map((item) => (
                <div key={item.area} className="py-4 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      {item.area}
                    </h3>
                    <span className="text-xs font-medium text-[#64748B]">
                      {item.status === 'fixed'
                        ? 'Fixed'
                        : item.status === 'synced'
                          ? 'Synced'
                          : 'Needs check'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#1E40AF]">
                    {item.summary}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
