(function () {
  const SPACE_URL = "https://vish7254-vishal-resume-bot.hf.space";

  const style = document.createElement("style");
  style.textContent = `
    @keyframes vrBotFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    @keyframes vrShadowPulse {
      0%, 100% { transform: scaleX(1); opacity: 0.9; }
      50% { transform: scaleX(0.76); opacity: 0.45; }
    }
    @keyframes vrWaveArm {
      0%, 55%, 100% { transform: rotate(0deg); }
      63% { transform: rotate(18deg); }
      71% { transform: rotate(-10deg); }
      79% { transform: rotate(16deg); }
      87% { transform: rotate(-6deg); }
    }
    @keyframes vrBlink {
      0%, 92%, 98%, 100% { transform: scaleY(1); }
      95% { transform: scaleY(0.12); }
    }
    @keyframes vrAntennaGlow {
      0%, 100% { transform: scale(1); filter: brightness(1); }
      50% { transform: scale(1.18); filter: brightness(1.18); }
    }
    @keyframes vrBubblePop {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-2px); }
    }
    #vr-chat-btn {
      position: fixed;
      bottom: 18px;
      right: 20px;
      width: 76px;
      height: 82px;
      padding: 0;
      border-radius: 50%;
      background: transparent;
      border: none;
      cursor: pointer;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #vr-chat-btn:hover {
      transform: scale(1.08);
    }
    #vr-chat-btn:active {
      transform: scale(0.95);
    }
    #vr-chat-btn .vr-mascot-svg {
      width: 76px;
      height: 82px;
      filter: drop-shadow(0 6px 14px rgba(8, 145, 178, 0.26));
      transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #vr-chat-btn .vr-bot-body {
      animation: vrBotFloat 2.6s ease-in-out infinite;
      transform-origin: 60px 68px;
    }
    #vr-chat-btn .vr-bot-shadow {
      animation: vrShadowPulse 2.6s ease-in-out infinite;
      transform-origin: 60px 123px;
    }
    #vr-chat-btn .vr-bot-arm-left {
      animation: vrWaveArm 3.2s ease-in-out infinite;
      transform-origin: 39px 89px;
    }
    #vr-chat-btn .vr-bot-eyes {
      animation: vrBlink 4.4s ease-in-out infinite;
      transform-origin: 60px 56px;
    }
    #vr-chat-btn .vr-bot-antenna-tip {
      animation: vrAntennaGlow 1.9s ease-in-out infinite;
      transform-origin: 60px 11.5px;
    }
    #vr-chat-btn .vr-close-fab {
      position: absolute;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: linear-gradient(135deg, #00C6E6, #0891B2);
      color: #ffffff;
      box-shadow: 0 8px 24px rgba(8, 145, 178, 0.42);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transform: rotate(-90deg) scale(0.6);
      pointer-events: none;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
    }
    #vr-chat-btn.vr-open .vr-mascot-svg {
      opacity: 0;
      transform: scale(0.6);
      pointer-events: none;
    }
    #vr-chat-btn.vr-open .vr-close-fab {
      opacity: 1;
      transform: rotate(0deg) scale(1);
    }
    #vr-chat-badge {
      position: fixed;
      bottom: 62px;
      right: 102px;
      background: linear-gradient(135deg, #ecfeff, #f0fdf4);
      color: #0e7490;
      border: 1px solid #a5f3fc;
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      font-size: 13px;
      font-weight: 600;
      padding: 7px 13px;
      border-radius: 999px;
      box-shadow: 0 6px 18px rgba(8, 145, 178, 0.16);
      z-index: 99998;
      pointer-events: none;
      animation: vrBubblePop 2.8s ease-in-out infinite;
    }
    #vr-chat-badge::after {
      content: "";
      position: absolute;
      right: -6px;
      bottom: 8px;
      width: 10px;
      height: 10px;
      background: #f0fdf4;
      border-right: 1px solid #a5f3fc;
      border-bottom: 1px solid #a5f3fc;
      transform: rotate(-45deg);
    }
    #vr-chat-box {
      position: fixed;
      bottom: 104px;
      right: 24px;
      width: 376px;
      max-width: calc(100vw - 32px);
      height: 500px;
      max-height: calc(100vh - 128px);
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      box-shadow: 0 20px 45px rgba(15, 23, 42, 0.18);
      display: none;
      flex-direction: column;
      overflow: hidden;
      z-index: 99999;
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
    }
    #vr-chat-header {
      background: linear-gradient(135deg, #0f172a, #1e293b);
      color: #ffffff;
      padding: 14px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    #vr-chat-header h4 { margin: 0; font-size: 15px; font-weight: 600; }
    .vr-header-actions { display: flex; align-items: center; gap: 4px; }
    #vr-chat-reset,
    #vr-chat-close {
      background: none;
      border: none;
      color: #cbd5e1;
      line-height: 1;
      padding: 4px 6px;
      cursor: pointer;
      border-radius: 6px;
    }
    #vr-chat-reset { font-size: 15px; }
    #vr-chat-close { font-size: 22px; }
    #vr-chat-reset:hover,
    #vr-chat-close:hover { color: #ffffff; background: rgba(255, 255, 255, 0.1); }
    #vr-chat-messages {
      flex: 1;
      padding: 14px;
      overflow-y: auto;
      background: #f8fafc;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .vr-msg {
      max-width: 88%;
      padding: 10px 13px;
      border-radius: 12px;
      font-size: 13.5px;
      line-height: 1.5;
      word-wrap: break-word;
      white-space: pre-wrap;
    }
    .vr-bot { background: #ffffff; color: #1e293b; border: 1px solid #e2e8f0; align-self: flex-start; white-space: normal; }
    .vr-bot p { margin: 0 0 8px 0; }
    .vr-bot p:last-of-type { margin-bottom: 0; }
    .vr-bot ul { margin: 4px 0 8px 0; padding-left: 18px; list-style: disc; }
    .vr-bot li { margin-bottom: 4px; }
    .vr-bot strong { font-weight: 600; color: #0f172a; }
    .vr-bot em { font-style: italic; color: #334155; }
    .vr-bot code { font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; background: #f1f5f9; padding: 1px 5px; border-radius: 4px; }
    .vr-user { background: #0891B2; color: #ffffff; align-self: flex-end; }
    .vr-meta { font-size: 10px; color: #64748b; margin-top: 8px; padding-top: 6px; border-top: 1px solid #f1f5f9; white-space: normal; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .vr-fb-group { display: inline-flex; align-items: center; gap: 4px; }
    .vr-fb-btn { background: none; border: 1px solid transparent; border-radius: 5px; padding: 1px 5px; font-size: 11px; line-height: 1.2; cursor: pointer; opacity: 0.65; transition: opacity 0.15s ease, background 0.15s ease, border-color 0.15s ease; }
    .vr-fb-btn:hover:not(:disabled) { opacity: 1; background: #f1f5f9; border-color: #cbd5e1; }
    .vr-fb-btn:disabled { cursor: default; }
    .vr-fb-btn.vr-fb-selected { opacity: 1; background: #ecfeff; border-color: #a5f3fc; }
    #vr-chips {
      display: flex;
      gap: 6px;
      padding: 8px 12px;
      overflow-x: auto;
      background: #f1f5f9;
      border-top: 1px solid #e2e8f0;
    }
    .vr-chip {
      white-space: nowrap;
      font-size: 11.5px;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      background: #fff;
      color: #334155;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    .vr-chip:hover { background: #ecfeff; border-color: #0891B2; color: #0e7490; }
    #vr-chat-form {
      display: flex;
      padding: 10px;
      border-top: 1px solid #e2e8f0;
      background: #ffffff;
      gap: 8px;
    }
    #vr-chat-input {
      flex: 1;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 13.5px;
      outline: none;
    }
    #vr-chat-input:focus { border-color: #0891B2; }
    #vr-chat-send {
      background: #0891B2;
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 0 14px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
    }
    #vr-chat-send:hover:not(:disabled) { background: #0e7490; }
    #vr-chat-send:disabled { opacity: 0.6; cursor: not-allowed; }
    @media (max-width: 480px) {
      #vr-chat-badge { display: none !important; }
      #vr-chat-btn { width: 68px; height: 74px; right: 14px; bottom: 14px; }
      #vr-chat-btn .vr-mascot-svg { width: 68px; height: 74px; }
    }
    @media (prefers-reduced-motion: reduce) {
      #vr-chat-btn .vr-bot-body,
      #vr-chat-btn .vr-bot-shadow,
      #vr-chat-btn .vr-bot-arm-left,
      #vr-chat-btn .vr-bot-eyes,
      #vr-chat-btn .vr-bot-antenna-tip,
      #vr-chat-badge {
        animation: none !important;
      }
      #vr-chat-btn,
      #vr-chat-btn .vr-mascot-svg,
      #vr-chat-btn .vr-close-fab {
        transition: none !important;
      }
    }
    @media print {
      #vr-chat-btn, #vr-chat-badge, #vr-chat-box { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  const badge = document.createElement("div");
  badge.id = "vr-chat-badge";
  badge.textContent = "Ask about Vishal's Resume";

  const btn = document.createElement("button");
  btn.id = "vr-chat-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "Open Resume Chatbot");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = `
    <svg class="vr-mascot-svg" viewBox="0 0 120 132" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vrHeadGrad" x1="18" y1="76" x2="96" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00C8FF" />
          <stop offset="52%" stop-color="#1AE5C2" />
          <stop offset="100%" stop-color="#CBFF72" />
        </linearGradient>
        <linearGradient id="vrBodyGrad" x1="34" y1="112" x2="84" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00C8FF" />
          <stop offset="58%" stop-color="#1FE6BE" />
          <stop offset="100%" stop-color="#AEFA84" />
        </linearGradient>
        <linearGradient id="vrArmLeftGrad" x1="14" y1="76" x2="40" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00B8F0" />
          <stop offset="100%" stop-color="#16DCC8" />
        </linearGradient>
        <linearGradient id="vrArmRightGrad" x1="76" y1="106" x2="92" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00C4F2" />
          <stop offset="65%" stop-color="#2CE8BD" />
          <stop offset="100%" stop-color="#AEFA88" />
        </linearGradient>
        <linearGradient id="vrAntennaGrad" x1="48" y1="34" x2="72" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00D2F0" />
          <stop offset="55%" stop-color="#58EEB0" />
          <stop offset="100%" stop-color="#CEFF75" />
        </linearGradient>
        <linearGradient id="vrVisorGrad" x1="30" y1="44" x2="90" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#071626" />
          <stop offset="100%" stop-color="#04101C" />
        </linearGradient>
        <radialGradient id="vrShadowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#0891B2" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#0891B2" stop-opacity="0" />
        </radialGradient>
      </defs>

      <ellipse class="vr-bot-shadow" cx="60" cy="123" rx="24" ry="5" fill="url(#vrShadowGrad)" />

      <g class="vr-bot-body">
        <path class="vr-bot-arm-left" d="M40 87C31 82 21 76 16 79C12 81.5 16.5 89 27 93C32 95 37 95 40 94Z" fill="url(#vrArmLeftGrad)" />

        <path d="M36 88C36 82.5 41.5 80 51 80H69C78.5 80 84 82.5 84 88C84 99.5 76 114 60 114C44 114 36 99.5 36 88Z" fill="url(#vrBodyGrad)" />

        <path d="M81 84.5C86.5 84.5 90.5 89.5 90.5 97C90.5 103.2 87.5 107.8 83.2 108C79.4 108.2 77.5 103.8 77.5 96.5C77.5 89.8 78.6 84.5 81 84.5Z" fill="url(#vrArmRightGrad)" />
        <path d="M86.2 89.2C87.7 91.5 88.2 94.6 88 97.6" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.85" />
        <circle cx="85.8" cy="100.8" r="1" fill="#FFFFFF" fill-opacity="0.85" />

        <rect x="49.5" y="25.5" width="21" height="8.5" rx="4" fill="url(#vrAntennaGrad)" />
        <rect x="58.2" y="13.5" width="3.6" height="13" rx="1.8" fill="url(#vrAntennaGrad)" />
        <g class="vr-bot-antenna-tip">
          <circle cx="60" cy="11.5" r="5" fill="url(#vrAntennaGrad)" />
          <circle cx="58.2" cy="9.8" r="1.4" fill="#FFFFFF" fill-opacity="0.85" />
        </g>
        <path d="M64 27.6H67" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" stroke-opacity="0.7" />

        <path d="M18 62C18 42 32.5 31 60 31C87.5 31 102 42 102 62C102 74.5 92.5 80.5 76 80.5H44C27.5 80.5 18 74.5 18 62Z" fill="url(#vrHeadGrad)" />
        <ellipse cx="83.5" cy="40.5" rx="5.2" ry="3.2" transform="rotate(34 83.5 40.5)" fill="#FFFFFF" fill-opacity="0.92" />
        <circle cx="75.8" cy="36.2" r="1.5" fill="#FFFFFF" fill-opacity="0.9" />

        <path d="M29 58.2C29 49.5 35.5 44.5 45 44.5H75C84.5 44.5 91 49.5 91 58.2C91 63.4 87.2 66.8 81 66.8H39C32.8 66.8 29 63.4 29 58.2Z" fill="url(#vrVisorGrad)" />
        <path d="M74.5 47.2C80.5 47.8 85 50.5 86.8 54.6" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.8" />

        <g class="vr-bot-eyes">
          <circle cx="46.5" cy="56" r="6.4" stroke="#FFFFFF" stroke-width="1.8" fill="#061422" />
          <circle cx="47.2" cy="55.6" r="4.1" fill="#0B1E33" />
          <circle cx="48.5" cy="54" r="1.9" fill="#FFFFFF" />
          <circle cx="44.8" cy="57.8" r="0.85" fill="#FFFFFF" fill-opacity="0.9" />

          <circle cx="73.5" cy="56" r="6.4" stroke="#FFFFFF" stroke-width="1.8" fill="#061422" />
          <circle cx="72.8" cy="55.6" r="4.1" fill="#0B1E33" />
          <circle cx="74.8" cy="54" r="1.9" fill="#FFFFFF" />
          <circle cx="71.2" cy="57.8" r="0.85" fill="#FFFFFF" fill-opacity="0.9" />
        </g>

        <path d="M52.5 70.5C52.5 74.8 56 77.6 60 77.6C64 77.6 67.5 74.8 67.5 70.5C67.5 69.8 66.9 69.4 66.1 69.5L53.9 70.1C53 70.1 52.5 70.1 52.5 70.5Z" fill="#0C9E9E" fill-opacity="0.65" />
        <path d="M53.2 70.6L66.8 69.9C66.5 71.7 65.4 72.7 63.6 72.9L55.6 73.1C54.1 73.1 53.3 72.2 53.2 70.6Z" fill="#FFFFFF" fill-opacity="0.95" />
      </g>
    </svg>
    <span class="vr-close-fab" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </span>
  `;

  const box = document.createElement("div");
  box.id = "vr-chat-box";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Vishal's Resume Assistant");
  box.innerHTML = `
    <div id="vr-chat-header">
      <div>
        <h4>Vishal's Resume Assistant</h4>
      </div>
      <div class="vr-header-actions">
        <button id="vr-chat-reset" type="button" title="New conversation" aria-label="Start new conversation">&#8635;</button>
        <button id="vr-chat-close" type="button" aria-label="Close chat">&times;</button>
      </div>
    </div>
    <div id="vr-chat-messages">
      <div class="vr-msg vr-bot">Hi! Ask me anything about Vishal's background, experience, skills, or projects.</div>
    </div>
    <div id="vr-chips">
      <button class="vr-chip" type="button" data-q="Summarize Vishal's GenAI & LLMOps stack">GenAI &amp; LLMOps Stack</button>
      <button class="vr-chip" type="button" data-q="Tell me about Vishal's Production RAG project">Production RAG Project</button>
      <button class="vr-chip" type="button" data-q="What companies and roles has Vishal worked in?">Experience &amp; Roles</button>
    </div>
    <form id="vr-chat-form">
      <input id="vr-chat-input" type="text" placeholder="Ask about Vishal's resume..." required />
      <button id="vr-chat-send" type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(badge);
  document.body.appendChild(btn);
  document.body.appendChild(box);

  function setOpen(open) {
    box.style.display = open ? "flex" : "none";
    badge.style.display = open ? "none" : "block";
    btn.classList.toggle("vr-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close Resume Chatbot" : "Open Resume Chatbot");
    if (open) {
      inputEl.focus();
    }
  }

  function createSessionId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return "vr-" + window.crypto.randomUUID();
    }
    return "vr-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }

  let sessionId = "";
  try {
    sessionId = sessionStorage.getItem("vr_chat_session_id") || createSessionId();
    sessionStorage.setItem("vr_chat_session_id", sessionId);
  } catch {
    sessionId = createSessionId();
  }

  btn.addEventListener("click", () => {
    setOpen(box.style.display !== "flex");
  });
  document.getElementById("vr-chat-close").addEventListener("click", () => {
    setOpen(false);
  });
  document.getElementById("vr-chat-reset").addEventListener("click", () => {
    sessionId = createSessionId();
    try {
      sessionStorage.setItem("vr_chat_session_id", sessionId);
    } catch {
      // ignore storage errors in restricted iframes
    }
    messagesEl.innerHTML = "";
    const greeting = document.createElement("div");
    greeting.className = "vr-msg vr-bot";
    greeting.textContent = "Hi! Ask me anything about Vishal's background, experience, skills, or projects.";
    messagesEl.appendChild(greeting);
    inputEl.focus();
  });

  const messagesEl = document.getElementById("vr-chat-messages");
  const inputEl = document.getElementById("vr-chat-input");
  const sendBtn = document.getElementById("vr-chat-send");

  function appendInlineMarkdown(parent, text) {
    const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;
    let lastIndex = 0;
    let match;
    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const token = match[0];
      if (token.startsWith("**") && token.endsWith("**")) {
        const strong = document.createElement("strong");
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      } else if (token.startsWith("*") && token.endsWith("*")) {
        const em = document.createElement("em");
        em.textContent = token.slice(1, -1);
        parent.appendChild(em);
      } else if (token.startsWith("`") && token.endsWith("`")) {
        const code = document.createElement("code");
        code.textContent = token.slice(1, -1);
        parent.appendChild(code);
      }
      lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function renderSafeMarkdown(container, text) {
    const lines = String(text || "").split(/\r?\n/);
    let currentList = null;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        currentList = null;
        continue;
      }
      const bulletMatch = line.match(/^(?:[-*•])\s+(.+)$/);
      if (bulletMatch) {
        if (!currentList) {
          currentList = document.createElement("ul");
          container.appendChild(currentList);
        }
        const li = document.createElement("li");
        appendInlineMarkdown(li, bulletMatch[1]);
        currentList.appendChild(li);
      } else {
        currentList = null;
        const p = document.createElement("p");
        appendInlineMarkdown(p, line);
        container.appendChild(p);
      }
    }
  }

  function appendMsg(text, sender, modelTag) {
    const div = document.createElement("div");
    div.className = `vr-msg ${sender === "user" ? "vr-user" : "vr-bot"}`;
    if (sender === "user") {
      div.textContent = text;
    } else {
      renderSafeMarkdown(div, text);
    }
    if (modelTag) {
      const meta = document.createElement("div");
      meta.className = "vr-meta";
      meta.textContent = `Powered by ${modelTag}`;
      div.appendChild(meta);
    }
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function parseSseResult(sseText) {
    let currentEvent = "";
    let lastCompleteData = null;
    let lastErrorData = null;
    let lastData = null;

    for (const rawLine of sseText.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) {
        currentEvent = "";
        continue;
      }
      if (line.startsWith("event:")) {
        currentEvent = line.slice(6).trim();
      } else if (line.startsWith("data:")) {
        const data = line.slice(5).trim();
        lastData = data;
        if (currentEvent === "complete") {
          lastCompleteData = data;
        } else if (currentEvent === "error") {
          lastErrorData = data;
        }
      }
    }

    if (lastErrorData && !lastCompleteData) {
      throw new Error("Space returned an error: " + lastErrorData);
    }

    const payload = lastCompleteData || lastData;
    if (!payload) {
      throw new Error("Empty stream response");
    }

    const parsed = JSON.parse(payload);
    return Array.isArray(parsed) ? parsed[0] : parsed;
  }

  function splitStreamFooter(rawText) {
    const str = String(rawText || "");
    const idx = str.lastIndexOf("\n\n*(Served via:");
    if (idx === -1) {
      return { body: str, modelTag: null };
    }
    const body = str.slice(0, idx).trimEnd();
    const footer = str.slice(idx);
    const modelMatch = footer.match(/Served via:\s*`([^`]+)`/);
    return {
      body,
      modelTag: modelMatch ? modelMatch[1] : "LangGraph RAG",
    };
  }

  function sendFeedback(query, answer, rating, modelTag) {
    fetch(`${SPACE_URL}/gradio_api/call/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [sessionId, String(query || ""), String(answer || ""), rating, String(modelTag || "unknown"), ""],
      }),
    }).catch(() => {
      // fail silently if feedback endpoint isn't deployed yet
    });
  }

  function updateBotBubble(el, bodyText, modelTag, queryText) {
    el.textContent = "";
    el.style.whiteSpace = "normal";
    renderSafeMarkdown(el, bodyText);
    if (modelTag) {
      const meta = document.createElement("div");
      meta.className = "vr-meta";
      const label = document.createElement("span");
      label.textContent = `Powered by ${modelTag}`;
      meta.appendChild(label);

      if (queryText) {
        const group = document.createElement("span");
        group.className = "vr-fb-group";
        const upBtn = document.createElement("button");
        upBtn.type = "button";
        upBtn.className = "vr-fb-btn";
        upBtn.title = "Helpful answer";
        upBtn.setAttribute("aria-label", "Helpful answer");
        upBtn.textContent = "👍";
        const downBtn = document.createElement("button");
        downBtn.type = "button";
        downBtn.className = "vr-fb-btn";
        downBtn.title = "Needs improvement";
        downBtn.setAttribute("aria-label", "Needs improvement");
        downBtn.textContent = "👎";

        const submit = (rating, chosenBtn) => {
          upBtn.disabled = true;
          downBtn.disabled = true;
          chosenBtn.classList.add("vr-fb-selected");
          sendFeedback(queryText, bodyText, rating, modelTag);
        };
        upBtn.addEventListener("click", () => submit("up", upBtn));
        downBtn.addEventListener("click", () => submit("down", downBtn));
        group.appendChild(upBtn);
        group.appendChild(downBtn);
        meta.appendChild(group);
      }
      el.appendChild(meta);
    }
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function readSseStream(sseRes, onChunk) {
    if (!sseRes.body || typeof sseRes.body.getReader !== "function") {
      const fullText = await sseRes.text();
      return parseSseResult(fullText);
    }

    const reader = sseRes.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let currentEvent = "";
    let lastComplete = null;
    let lastError = null;
    let lastData = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || "";

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) {
          currentEvent = "";
          continue;
        }
        if (line.startsWith("event:")) {
          currentEvent = line.slice(6).trim();
        } else if (line.startsWith("data:")) {
          const data = line.slice(5).trim();
          lastData = data;
          if (currentEvent === "error") {
            lastError = data;
          } else if (currentEvent === "complete") {
            lastComplete = data;
          } else if (currentEvent === "generating") {
            try {
              const parsed = JSON.parse(data);
              const val = Array.isArray(parsed) ? parsed[0] : parsed;
              if (typeof val === "string" && onChunk) {
                onChunk(val);
              }
            } catch {
              // ignore partial/non-JSON heartbeat chunks
            }
          }
        }
      }
    }

    if (lastError && !lastComplete) {
      throw new Error("Space returned an error: " + lastError);
    }
    const payload = lastComplete || lastData;
    if (!payload) {
      throw new Error("Empty stream response");
    }
    const parsed = JSON.parse(payload);
    return Array.isArray(parsed) ? parsed[0] : parsed;
  }

  async function sendMessage(query) {
    const trimmed = (query || "").trim();
    if (!trimmed) return;
    appendMsg(trimmed, "user");
    inputEl.value = "";
    sendBtn.disabled = true;

    const botEl = appendMsg("Searching resume & reranking...", "bot");

    try {
      const streamEndpoint = `${SPACE_URL}/gradio_api/call/chat_stream`;
      const memEndpoint = `${SPACE_URL}/gradio_api/call/chat_memory`;
      let endpoint = streamEndpoint;
      let isStreamingEndpoint = true;

      let postRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [trimmed, sessionId] }),
      });

      // Fallback cleanly to /chat_memory if /chat_stream isn't deployed yet
      if (postRes.status === 404) {
        endpoint = memEndpoint;
        isStreamingEndpoint = false;
        postRes = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: [trimmed, sessionId] }),
        });
      }

      // Legacy fallback to stateless /chat
      if (postRes.status === 404) {
        endpoint = `${SPACE_URL}/gradio_api/call/chat`;
        isStreamingEndpoint = false;
        postRes = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: [trimmed] }),
        });
      }

      if (!postRes.ok) {
        throw new Error(`HTTP ${postRes.status}`);
      }

      const { event_id } = await postRes.json();
      if (!event_id) {
        throw new Error("Missing event ID from Hugging Face Space");
      }

      const sseRes = await fetch(`${endpoint}/${encodeURIComponent(event_id)}`);
      if (!sseRes.ok) {
        throw new Error(`Stream HTTP ${sseRes.status}`);
      }

      if (isStreamingEndpoint) {
        const finalResult = await readSseStream(sseRes, (partialText) => {
          const { body } = splitStreamFooter(partialText);
          if (body) {
            updateBotBubble(botEl, body, null);
          }
        });
        const finalStr = typeof finalResult === "string" ? finalResult : (finalResult && finalResult.reply) || "";
        const { body, modelTag } = splitStreamFooter(finalStr);
        updateBotBubble(botEl, body || "No answer returned.", modelTag || "LangGraph RAG", trimmed);
      } else {
        const sseText = await sseRes.text();
        const result = parseSseResult(sseText);
        if (typeof result === "string") {
          const { body, modelTag } = splitStreamFooter(result);
          updateBotBubble(botEl, body, modelTag || "LangGraph RAG", trimmed);
        } else {
          updateBotBubble(
            botEl,
            (result && result.reply) || "No answer returned.",
            (result && result.model) || "LangGraph RAG",
            trimmed
          );
        }
      }
    } catch (err) {
      botEl.textContent =
        "Error: " + (err && err.message ? err.message : err) + ". Wait 15s and retry if the Space was waking up.";
      console.error("Resume Chatbot Error:", err);
    } finally {
      sendBtn.disabled = false;
    }
  }

  document.getElementById("vr-chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(inputEl.value);
  });

  document.querySelectorAll(".vr-chip").forEach((chip) => {
    chip.addEventListener("click", () => sendMessage(chip.getAttribute("data-q")));
  });
})();
