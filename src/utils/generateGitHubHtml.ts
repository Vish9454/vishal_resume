import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  ExportOptions,
  GITHUB_SKILLSOFT_URL,
  RESUME_PROFILE,
  SKILL_GROUPS,
} from '../data/resumeData';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCompanyLogoSvg(companyId: string): string {
  switch (companyId) {
    case 'citi-bank':
      return `<svg viewBox="0 0 92 42" style="height:34px;width:auto;" role="img" aria-label="Citi Bank logo"><path d="M36 16 C44 6, 58 6, 66 16" fill="none" stroke="#D9272E" stroke-width="3.5" stroke-linecap="round"/><text x="46" y="36" text-anchor="middle" font-family="'Plus Jakarta Sans',Arial,sans-serif" font-size="26" font-weight="700" letter-spacing="-0.5" fill="#003B70">citi</text></svg>`;
    case 'publicis-sapient':
      return `<svg viewBox="0 0 156 36" style="height:30px;width:auto;" role="img" aria-label="Publicis Sapient logo"><circle cx="14" cy="18" r="11" fill="#FE414D"/><path d="M10 18 L14 12 L18 18 L14 24 Z" fill="#FFFFFF"/><text x="32" y="16" font-family="'Plus Jakarta Sans',Arial,sans-serif" font-size="12" font-weight="700" fill="#0F172A">publicis</text><text x="32" y="29" font-family="'Plus Jakarta Sans',Arial,sans-serif" font-size="12" font-weight="700" fill="#0F172A">sapient</text></svg>`;
    case 'bank-of-america':
      return `<svg viewBox="0 0 218 36" style="height:28px;width:auto;" role="img" aria-label="Bank of America logo"><text x="0" y="24" font-family="'Plus Jakarta Sans',Arial,sans-serif" font-size="14.5" font-weight="700" letter-spacing="0.8" fill="#012169">BANK OF AMERICA</text><g transform="translate(160,7)"><path d="M2 15.5 C9 11.2, 17 8.4, 24.5 6.8 L27.8 8.3 C20.2 10.1, 12.2 13, 5.2 17.5 Z" fill="#012169"/><path d="M8.5 19.2 C15.5 14.8, 23.2 12, 31 10.3 L34.2 11.8 C26.4 13.7, 18.6 16.6, 11.7 21.2 Z" fill="#012169"/><path d="M17.5 6.4 C24.2 4.3, 31.2 3.1, 37.8 2.6 L40.6 4.1 C33.8 4.8, 27 6.1, 20.4 8.2 Z" fill="#E31837"/><path d="M25 9.8 C31.8 7.5, 39 6.1, 46 5.4 L49 7 C42 7.9, 34.8 9.4, 28 11.8 Z" fill="#E31837"/><path d="M18.6 22.8 C26.8 17.8, 36.2 14.3, 45.8 12.2 L49.8 14.2 C39.8 16.5, 30.2 20.1, 21.8 25.2 Z" fill="#E31837"/></g></svg>`;
    case 'connectwise':
      return `<svg viewBox="0 0 156 34" style="height:28px;width:auto;" role="img" aria-label="ConnectWise logo"><path d="M4 22 L12 8 L20 22 L16 22 L12 15 L8 22 Z" fill="#005CB9"/><path d="M14 22 L22 8 L30 22 L26 22 L22 15 L18 22 Z" fill="#00A3E0"/><text x="36" y="22" font-family="'Plus Jakarta Sans',Arial,sans-serif" font-size="15" font-weight="700" fill="#0B2D52">Connect<tspan fill="#005CB9">Wise</tspan></text></svg>`;
    case 'algoworks':
      return `<svg viewBox="0 0 142 34" style="height:28px;width:auto;" role="img" aria-label="Algoworks logo"><path d="M6 25 L16 7 L26 25 H20 L16 17 L12 25 Z" fill="#D62828"/><circle cx="16" cy="24" r="2.2" fill="#0F172A"/><text x="33" y="23" font-family="'Plus Jakarta Sans',Arial,sans-serif" font-size="16" font-weight="700" fill="#0F172A">algo<tspan fill="#D62828">works</tspan></text></svg>`;
    case 'ameyo':
      return `<svg viewBox="0 0 124 34" style="height:28px;width:auto;" role="img" aria-label="Ameyo Soft Solutions logo"><circle cx="14" cy="17" r="10" fill="none" stroke="#F58220" stroke-width="3.5"/><path d="M14 7 A10 10 0 0 1 24 17" fill="none" stroke="#0B4F8A" stroke-width="3.5"/><text x="32" y="23" font-family="'Plus Jakarta Sans',Arial,sans-serif" font-size="17" font-weight="700" fill="#0B4F8A">ameyo</text></svg>`;
    default:
      return '';
  }
}

export function generateGitHubIndexHtml(options: ExportOptions): string {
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

  const summary = RESUME_PROFILE.summaryTemplate(options.experienceLabel);

  const profileRows = [
    { label: 'Name', value: RESUME_PROFILE.name },
    { label: 'Experience', value: options.experienceLabel },
    { label: 'Company', value: `${RESUME_PROFILE.company}, Pune` },
    { label: 'Designation', value: RESUME_PROFILE.title },
    { label: 'Location', value: RESUME_PROFILE.location },
    {
      label: 'E-mail',
      value: RESUME_PROFILE.email,
      href: `mailto:${RESUME_PROFILE.email}`,
    },
    ...(options.includePhone
      ? [
          {
            label: 'Phone',
            value: RESUME_PROFILE.phone,
            href: `tel:${RESUME_PROFILE.phone.replace(/\s+/g, '')}`,
          },
        ]
      : []),
  ]
    .map(
      (row) => `
            <div class="dl-row">
              <dt>${escapeHtml(row.label)}</dt>
              <dd>${
                row.href
                  ? `<a href="${escapeHtml(row.href)}">${escapeHtml(row.value)}</a>`
                  : escapeHtml(row.value)
              }</dd>
            </div>`
    )
    .join('');

  const tabButtonsHtml = EXPERIENCE_LIST.map(
    (role, idx) => `
              <button type="button" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" class="tab-btn${idx === 0 ? ' active' : ''}" data-index="${idx}">${escapeHtml(role.company)}</button>`
  ).join('');

  const tabPanelsHtml = EXPERIENCE_LIST.map(
    (role, idx) => `
          <div class="tab-panel${idx === 0 ? ' active' : ''}" role="tabpanel" data-index="${idx}">
            <div class="role-top">
              <div>
                <h3>${escapeHtml(role.company)}</h3>
                <p class="role-title">${escapeHtml(role.role)}</p>
                <p class="role-domain">${escapeHtml(role.domain)}</p>
              </div>
              <div class="role-meta">
                <span class="mono period">${escapeHtml(role.period)}</span>
                <span>${escapeHtml(role.location)}</span>
                <div class="role-logo">${getCompanyLogoSvg(role.id)}</div>
              </div>
            </div>
            <ul class="role-bullets">
              ${role.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n              ')}
            </ul>
            <p class="role-stack"><strong>Stack:</strong> ${role.technologies.map(escapeHtml).join(' &middot; ')}</p>
          </div>`
  ).join('');

  const educationHtml = education
    .map(
      (ed) => `
            <div class="tl-item">
              <span class="tl-dot" aria-hidden="true"></span>
              <div class="tl-card">
                <h3>${escapeHtml(ed.degree)}</h3>
                <p class="tl-period mono">${escapeHtml(ed.period)}</p>
                <p class="tl-sub">${escapeHtml(ed.institution)}</p>
                <p class="tl-detail">${escapeHtml(ed.detail)}</p>
              </div>
            </div>`
    )
    .join('');

  const skillsHtml = SKILL_GROUPS.map(
    (group) => `
            <div class="tl-item">
              <span class="tl-dot" aria-hidden="true"></span>
              <div class="tl-card">
                <h3>${escapeHtml(group.title)}</h3>
                <p class="tl-sub">${group.items.map(escapeHtml).join(' &middot; ')}</p>
              </div>
            </div>`
  ).join('');

  const certsHtml = certs
    .map(
      (cert) => `
            <li>
              <a href="${escapeHtml(cert.url)}" target="_blank" rel="noopener noreferrer">
                <div>
                  <strong>${escapeHtml(cert.name)}</strong>
                  <span>${escapeHtml(cert.issuer)}</span>
                </div>
                <span class="arrow" aria-hidden="true">&#8599;</span>
              </a>
            </li>`
    )
    .join('');

  const photoHtml = options.includeProfilePhoto
    ? `
        <div class="portrait-wrap">
          <div class="portrait-card">
            <img src="${escapeHtml(RESUME_PROFILE.githubPhotoPath)}" alt="${escapeHtml(RESUME_PROFILE.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
            <div class="portrait-fallback" style="display:none;">VS</div>
          </div>
        </div>`
    : '';

  const summaryParagraphsHtml = RESUME_PROFILE.summaryParagraphs(
    options.experienceLabel
  )
    .map((p) => `<p class="bio">${escapeHtml(p)}</p>`)
    .join('\n          ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(RESUME_PROFILE.name)} — ${escapeHtml(RESUME_PROFILE.title)}</title>
  <meta name="description" content="${escapeHtml(summary)}" />
  <meta property="og:title" content="${escapeHtml(RESUME_PROFILE.name)} — ${escapeHtml(RESUME_PROFILE.title)}" />
  <meta property="og:description" content="${escapeHtml(summary)}" />
  <meta property="og:type" content="website" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --ink: #0f172a;
      --muted: #475569;
      --subtle: #64748b;
      --border: #e2e8f0;
      --cyan: #00b4d9;
      --cyan-dark: #0891b2;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }
    .mono { font-family: "IBM Plex Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
    .script { font-family: "Caveat", cursive; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
    a:focus-visible, button:focus-visible { outline: 2px solid var(--cyan-dark); outline-offset: 2px; }

    /* Sticky Navbar */
    header {
      position: fixed; inset: 0 0 auto 0; z-index: 40;
      transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
      color: #fff;
    }
    header.scrolled {
      background: rgba(255, 255, 255, 0.96);
      color: var(--ink);
      box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
      backdrop-filter: blur(8px);
    }
    .nav-bar { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 64px; }
    .brand { font-family: "Caveat", cursive; font-size: 1.75rem; font-weight: 600; text-decoration: none; color: inherit; white-space: nowrap; }
    .nav-links { display: flex; align-items: center; gap: 26px; }
    .nav-links a {
      text-decoration: none; color: inherit; font-size: 0.875rem; font-weight: 500;
      opacity: 0.9; white-space: nowrap;
    }
    .nav-links a:hover { color: var(--cyan); opacity: 1; }
    .nav-cta {
      border: none; cursor: pointer; border-radius: 8px;
      padding: 8px 16px; font-family: inherit; font-size: 0.8125rem; font-weight: 600;
      background: var(--cyan); color: #04141d; white-space: nowrap;
    }
    header.scrolled .nav-cta { background: var(--cyan-dark); color: #fff; }
    .nav-cta:hover { opacity: 0.92; }

    /* Hero Banner */
    .hero {
      position: relative; min-height: 580px; display: flex; align-items: center; justify-content: center;
      text-align: center; color: #fff; padding: 96px 24px 72px; overflow: hidden;
      background: #0b1622;
    }
    .hero-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: center;
    }
    .hero-scrim {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(7,17,28,0.75) 0%, rgba(7,17,28,0.65) 50%, rgba(7,17,28,0.9) 100%);
    }
    .hero-content { position: relative; z-index: 2; max-width: 780px; }
    .hero-greeting { font-size: clamp(2rem, 4vw, 2.75rem); color: #38bdf8; margin: 0; line-height: 1; }
    .hero h1 { font-size: clamp(2.75rem, 6vw, 4.75rem); font-weight: 700; margin: 12px 0 14px; line-height: 1.05; letter-spacing: -0.02em; }
    .hero-role { font-size: 1.125rem; color: rgba(255,255,255,0.88); margin: 0; font-weight: 500; }
    .hero-tags { font-size: 0.875rem; color: rgba(255,255,255,0.65); margin: 8px 0 0; }
    .social-row { display: flex; justify-content: center; gap: 14px; margin-top: 28px; }
    .social-btn {
      width: 44px; height: 44px; border-radius: 999px; background: #fff; color: var(--ink);
      display: inline-flex; align-items: center; justify-content: center; text-decoration: none;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2); transition: transform 0.15s ease, background 0.15s ease, color 0.15s ease;
    }
    .social-btn:hover { transform: translateY(-2px); background: var(--cyan); color: #fff; }
    .social-btn svg { width: 20px; height: 20px; }
    .hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 32px; }
    .btn-cyan {
      border: none; cursor: pointer; text-decoration: none;
      background: var(--cyan); color: #04141d; font-family: inherit;
      padding: 11px 22px; border-radius: 8px; font-size: 0.875rem; font-weight: 600;
    }
    .btn-ghost {
      text-decoration: none; color: #fff;
      border: 1px solid rgba(255,255,255,0.35); background: rgba(255,255,255,0.08);
      padding: 11px 22px; border-radius: 8px; font-size: 0.875rem; font-weight: 500;
    }

    /* About Section */
    .about { background: #fff; padding: 72px 0; }
    .about-grid { display: grid; grid-template-columns: 248px 1fr; gap: 44px; align-items: start; }
    .portrait-wrap { display: flex; flex-direction: column; align-items: flex-start; padding-top: 4px; }
    .portrait-card {
      width: 224px; height: 224px; border-radius: 999px; overflow: hidden;
      border: 4px solid #fff; background: var(--bg);
      box-shadow: 0 4px 14px rgba(15,23,42,0.1);
      outline: 1px solid var(--border);
    }
    .portrait-card img, .portrait-fallback {
      width: 100%; height: 100%; object-fit: cover; object-position: top;
      display: block;
    }
    .portrait-fallback {
      align-items: center; justify-content: center;
      background: #ecfeff; color: var(--cyan-dark); font-size: 2rem; font-weight: 700;
    }
    .portrait-city { font-size: 0.78rem; color: var(--subtle); margin: 10px 0 0; }
    .metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 20px; max-width: 480px; }
    .metric-box {
      border: 1px solid var(--border); background: var(--bg); border-radius: 12px; padding: 12px;
    }
    .metric-num { font-size: 1.25rem; font-weight: 700; color: var(--cyan-dark); line-height: 1.1; }
    .metric-lbl { font-size: 0.72rem; font-weight: 600; color: var(--ink); margin-top: 4px; }
    .about h2 { font-size: 2rem; margin: 0 0 12px; letter-spacing: -0.01em; }
    .about p.bio { color: var(--muted); font-size: 0.96875rem; max-width: 70ch; margin: 0 0 12px; }
    dl.profile-dl { margin: 0; border-top: 1px solid #eef2f6; border-bottom: 1px solid #eef2f6; }
    .dl-row {
      display: grid; grid-template-columns: 140px 1fr; gap: 8px;
      padding: 11px 0; border-bottom: 1px solid #eef2f6; font-size: 0.9rem;
    }
    .dl-row:last-child { border-bottom: none; }
    .dl-row dt { font-weight: 600; color: var(--ink); }
    .dl-row dd { margin: 0; color: var(--muted); }
    .dl-row a { color: var(--cyan-dark); text-decoration: none; font-weight: 500; }
    .dl-row a:hover { text-decoration: underline; }

    /* Interactive Tabbed Experience */
    .exp-section { background: #f1f5f9; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 72px 0; }
    .sec-title { text-align: center; margin-bottom: 36px; }
    .sec-title h2 { font-size: 2rem; margin: 0; letter-spacing: -0.01em; }
    .sec-bar { width: 56px; height: 3px; background: var(--cyan); border-radius: 999px; margin: 12px auto 0; }
    .sec-title p { color: var(--muted); font-size: 0.9rem; margin: 10px 0 0; }
    .tabs-card {
      background: #fff; border: 1px solid var(--border); border-radius: 16px;
      overflow: hidden; box-shadow: 0 2px 8px rgba(15,23,42,0.04);
    }
    .tabs-header {
      display: flex; align-items: center; gap: 6px;
      background: var(--cyan); padding: 4px 8px; color: #fff;
    }
    .tab-arrow {
      border: none; background: transparent; color: #fff; cursor: pointer;
      width: 40px; height: 42px; border-radius: 8px; font-size: 1.25rem; flex-shrink: 0;
    }
    .tab-arrow:hover { background: rgba(255,255,255,0.18); }
    .tab-strip { display: flex; flex: 1; gap: 4px; overflow-x: auto; scrollbar-width: none; }
    .tab-strip::-webkit-scrollbar { display: none; }
    .tab-btn {
      position: relative; border: none; background: transparent; cursor: pointer;
      color: rgba(255,255,255,0.88); font-family: inherit; font-size: 0.8125rem; font-weight: 600;
      padding: 12px 16px; border-radius: 8px; white-space: nowrap; flex-shrink: 0;
    }
    .tab-btn:hover { background: rgba(255,255,255,0.12); color: #fff; }
    .tab-btn.active { background: rgba(255,255,255,0.22); color: #fff; }
    .tab-btn.active::after {
      content: ""; position: absolute; left: 12px; right: 12px; bottom: 0;
      height: 3px; background: #fff; border-radius: 3px 3px 0 0;
    }
    .tab-panel { display: none; padding: 32px 36px; animation: fadeIn 0.2s ease; }
    .tab-panel.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
    .role-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; border-bottom: 1px solid var(--border); padding-bottom: 20px; }
    .role-top h3 { font-size: 1.5rem; margin: 0; }
    .role-title { color: var(--cyan-dark); font-weight: 600; font-size: 0.96875rem; margin: 4px 0 0; }
    .role-domain { color: var(--subtle); font-size: 0.875rem; margin: 4px 0 0; }
    .role-meta { text-align: right; font-size: 0.8125rem; color: var(--subtle); display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
    .role-logo { margin-top: 8px; display: flex; align-items: center; }
    .role-meta .period { font-weight: 500; color: var(--ink); }
    .role-bullets { margin: 22px 0 0; padding-left: 20px; color: #334155; font-size: 0.95rem; }
    .role-bullets li { margin-bottom: 10px; }
    .role-stack { margin: 22px 0 0; padding-top: 16px; border-top: 1px solid #eef2f6; font-size: 0.8125rem; color: var(--subtle); }

    /* Two-column Timeline */
    .timeline-sec { background: #fff; padding: 72px 0; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
    .tl-head { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
    .tl-icon {
      width: 40px; height: 40px; border-radius: 999px; background: var(--cyan); color: #fff;
      display: inline-flex; align-items: center; justify-content: center; font-size: 1rem; font-weight: 700;
    }
    .tl-head h2 { font-size: 1.5rem; margin: 0; }
    .tl-list { position: relative; padding-left: 28px; display: flex; flex-direction: column; gap: 16px; }
    .tl-list::before { content: ""; position: absolute; top: 8px; bottom: 8px; left: 19px; width: 2px; background: var(--border); }
    .tl-item { position: relative; }
    .tl-dot {
      position: absolute; top: 20px; left: -13px; width: 12px; height: 12px;
      border-radius: 999px; border: 2px solid var(--cyan); background: #fff;
    }
    .tl-card { background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 18px 20px; }
    .tl-card h3 { font-size: 0.95rem; margin: 0; }
    .tl-period { font-size: 0.78rem; color: var(--cyan-dark); font-weight: 500; margin: 4px 0 0; }
    .tl-sub { font-size: 0.875rem; color: var(--muted); margin: 6px 0 0; }
    .tl-detail { font-size: 0.8rem; color: var(--subtle); margin: 2px 0 0; }
    .cert-list { list-style: none; padding: 0; margin: 0; border: 1px solid var(--border); border-radius: 12px; background: var(--bg); overflow: hidden; }
    .cert-list li { border-bottom: 1px solid var(--border); }
    .cert-list li:last-child { border-bottom: none; }
    .cert-list a {
      display: flex; justify-content: space-between; align-items: center; gap: 12px;
      padding: 15px 18px; text-decoration: none; color: inherit;
    }
    .cert-list a:hover { background: #fff; }
    .cert-list a:hover strong { color: var(--cyan-dark); }
    .cert-list strong { display: block; font-size: 0.875rem; }
    .cert-list span { font-size: 0.78rem; color: var(--subtle); }
    .extra-block { margin-top: 32px; }
    .extra-block h3 { font-size: 1.15rem; margin: 0 0 8px; }
    .extra-block p { font-size: 0.875rem; color: var(--muted); margin: 0; line-height: 1.7; }

    footer { background: #07111c; color: rgba(255,255,255,0.65); padding: 28px 0; font-size: 0.8125rem; }
    .foot-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
    footer a { color: rgba(255,255,255,0.8); text-decoration: none; }
    footer a:hover { color: #38bdf8; }

    @media (max-width: 820px) {
      .nav-links { display: none; }
      .about-grid, .two-col { grid-template-columns: 1fr; }
      .role-meta { text-align: left; align-items: flex-start; }
      .tab-panel { padding: 24px 20px; }
      .dl-row { grid-template-columns: 1fr; gap: 2px; }
    }

    /* Clean 2-page ATS print output */
    @media print {
      @page { size: A4; margin: 12mm 14mm; }
      body { background: #fff; font-size: 9pt; line-height: 1.35; }
      header, .hero-bg, .hero-scrim, .social-row, .hero-actions, .tabs-header, .portrait-card, .metrics, footer, .tl-dot, .tl-icon, .tl-list::before { display: none !important; }
      .hero { min-height: auto; padding: 0 0 10px; background: #fff; color: #000; text-align: left; border-bottom: 1.5px solid #000; }
      .hero-greeting { display: none; }
      .hero h1 { font-size: 20pt; margin: 0; color: #000; }
      .hero-role, .hero-tags { color: #333; font-size: 9pt; margin: 2px 0 0; }
      .container { max-width: 100%; padding: 0; }
      .about, .exp-section, .timeline-sec { padding: 12px 0; background: #fff; border: none; }
      .about-grid { grid-template-columns: 1fr; gap: 8px; }
      .about h2, .sec-title h2, .tl-head h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: 0.05em; text-align: left; }
      .sec-title { text-align: left; margin-bottom: 8px; }
      .sec-bar, .sec-title p { display: none; }
      .tabs-card { border: none; box-shadow: none; }
      .tab-panel { display: block !important; padding: 8px 0; border-bottom: 1px solid #e2e8f0; break-inside: avoid; }
      .role-top { padding-bottom: 4px; border: none; }
      .role-top h3 { font-size: 10pt; }
      .role-bullets { margin-top: 4px; font-size: 8.5pt; }
      .role-bullets li { margin-bottom: 2px; }
      .role-stack, .role-logo { display: none; }
      .tl-list { padding-left: 0; gap: 6px; }
      .tl-card { background: #fff; border: none; padding: 2px 0; }
      .cert-list { border: none; background: #fff; }
      .cert-list a { padding: 3px 0; }
      .two-col { grid-template-columns: 1fr 1fr; gap: 20px; }
    }
  </style>
</head>
<body>
  <header id="site-header">
    <div class="container nav-bar">
      <a href="#top" class="brand">${escapeHtml(RESUME_PROFILE.name)}</a>
      <nav class="nav-links" aria-label="Primary">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#credentials">Credentials</a>
      </nav>
      <button type="button" class="nav-cta" onclick="window.print()">Print PDF</button>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <img class="hero-bg" src="assets/img/hero-area.jpg" alt="" aria-hidden="true" onerror="this.style.display='none';" />
      <div class="hero-scrim" aria-hidden="true"></div>
      <div class="hero-content">
        <p class="hero-greeting script">Hi, this is</p>
        <h1>${escapeHtml(RESUME_PROFILE.name)}</h1>
        <p class="hero-role">${escapeHtml(RESUME_PROFILE.title)} &middot; ${escapeHtml(RESUME_PROFILE.company)}</p>
        <div class="social-row">
          <a class="social-btn" href="${escapeHtml(RESUME_PROFILE.linkedinUrl)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg>
          </a>
          <a class="social-btn" href="${escapeHtml(RESUME_PROFILE.githubUrl)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          </a>
          <a class="social-btn" href="mailto:${escapeHtml(RESUME_PROFILE.email)}" aria-label="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
        </div>
        <div class="hero-actions">
          <a href="#experience" class="btn-cyan">Explore Experience</a>
          <button type="button" class="btn-ghost" onclick="window.print()">Save 2-Page PDF</button>
        </div>
      </div>
    </section>

    <section id="about" class="about">
      <div class="container about-grid">${photoHtml}
        <div>
          <h2>Hello All!</h2>
          ${summaryParagraphsHtml}
          <dl class="profile-dl" style="margin-top: 20px;">${profileRows}
          </dl>
        </div>
      </div>
    </section>

    <section id="experience" class="exp-section">
      <div class="container">
        <div class="sec-title">
          <h2>Experience</h2>
          <div class="sec-bar"></div>
          <p>Select a company tab or use the arrows to explore each role.</p>
        </div>
        <div class="tabs-card">
          <div class="tabs-header">
            <button type="button" class="tab-arrow" id="tab-prev" aria-label="Previous company">&#8249;</button>
            <div class="tab-strip" role="tablist" aria-label="Work experience">${tabButtonsHtml}
            </div>
            <button type="button" class="tab-arrow" id="tab-next" aria-label="Next company">&#8250;</button>
          </div>
          ${tabPanelsHtml}
        </div>
      </div>
    </section>

    <section id="skills" class="timeline-sec">
      <div class="container two-col">
        <div>
          <div class="tl-head">
            <span class="tl-icon" aria-hidden="true">E</span>
            <h2>Education</h2>
          </div>
          <div class="tl-list">${educationHtml}
          </div>
          <div class="extra-block">
            <h3>Areas of Focus</h3>
            <p>${RESUME_PROFILE.areasOfFocus.map(escapeHtml).join(' &middot; ')}</p>
          </div>
          <div class="extra-block">
            <h3>Leadership &amp; Activities</h3>
            <p>${RESUME_PROFILE.activities.map(escapeHtml).join(' &middot; ')}</p>
          </div>
        </div>

        <div>
          <div class="tl-head">
            <span class="tl-icon" aria-hidden="true">S</span>
            <h2>Technical Skills</h2>
          </div>
          <div class="tl-list">${skillsHtml}
          </div>
          <div id="credentials" class="extra-block">
            <div class="tl-head" style="margin-bottom: 16px;">
              <span class="tl-icon" aria-hidden="true">C</span>
              <h2>Certifications</h2>
            </div>
            <ul class="cert-list">${certsHtml}
            </ul>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container foot-row">
      <span>&copy; ${new Date().getFullYear()} ${escapeHtml(RESUME_PROFILE.name)} &middot; ${escapeHtml(RESUME_PROFILE.location)}</span>
      <span><a href="${escapeHtml(RESUME_PROFILE.githubRepoUrl)}" target="_blank" rel="noopener noreferrer">Source Repo</a> &middot; <a href="${escapeHtml(RESUME_PROFILE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></span>
    </div>
  </footer>

  <script>
    (function () {
      var header = document.getElementById('site-header');
      function onScroll() {
        header.classList.toggle('scrolled', window.scrollY > 56);
      }
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      var btns = Array.prototype.slice.call(document.querySelectorAll('.tab-btn'));
      var panels = Array.prototype.slice.call(document.querySelectorAll('.tab-panel'));
      var current = 0;

      function activate(idx) {
        current = (idx + btns.length) % btns.length;
        btns.forEach(function (b, i) {
          var active = i === current;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
          if (active && b.scrollIntoView) {
            b.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
          }
        });
        panels.forEach(function (p, i) {
          p.classList.toggle('active', i === current);
        });
      }

      btns.forEach(function (b, i) {
        b.addEventListener('click', function () { activate(i); });
      });
      document.getElementById('tab-prev').addEventListener('click', function () { activate(current - 1); });
      document.getElementById('tab-next').addEventListener('click', function () { activate(current + 1); });
    })();
  </script>
</body>
</html>
`;
}
