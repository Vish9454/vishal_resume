(function () {
  const SPACE_URL = "https://vish7254-vishal-resume-bot.hf.space";

  const style = document.createElement("style");
  style.textContent = `
    @keyframes vrFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-7px); }
    }
    @keyframes vrWiggle {
      0%, 70%, 100% { transform: rotate(0deg); }
      78% { transform: rotate(-10deg); }
      86% { transform: rotate(10deg); }
      94% { transform: rotate(-5deg); }
    }
    @keyframes vrPulseRing {
      0% { transform: scale(1); opacity: 0.78; }
      100% { transform: scale(1.72); opacity: 0; }
    }
    @keyframes vrGlow {
      0%, 100% { box-shadow: 0 8px 22px rgba(8, 145, 178, 0.42), 0 0 0 0 rgba(0, 180, 217, 0.35); }
      50% { box-shadow: 0 14px 30px rgba(8, 145, 178, 0.58), 0 0 18px 2px rgba(0, 180, 217, 0.45); }
    }
    @keyframes vrDotBounce {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.65; }
      30% { transform: translateY(-2.8px); opacity: 1; }
    }
    #vr-chat-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 58px;
      height: 58px;
      border-radius: 50%;
      background: linear-gradient(135deg, #00C6E6, #0891B2);
      color: #fff;
      border: 2px solid rgba(255, 255, 255, 0.45);
      box-shadow: 0 8px 24px rgba(8, 145, 178, 0.42);
      cursor: pointer;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
      animation: vrFloat 2.4s ease-in-out infinite, vrGlow 2.4s ease-in-out infinite;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
    }
    #vr-chat-btn::before,
    #vr-chat-btn::after {
      content: "";
      position: absolute;
      inset: -2px;
      border-radius: 50%;
      border: 2.5px solid #00B4D9;
      pointer-events: none;
      animation: vrPulseRing 2.2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
    }
    #vr-chat-btn::after {
      animation-delay: 1.1s;
    }
    #vr-chat-btn:hover {
      animation-play-state: paused;
      transform: scale(1.09);
      box-shadow: 0 12px 30px rgba(8, 145, 178, 0.58);
    }
    #vr-chat-btn:active {
      transform: scale(0.95);
    }
    #vr-chat-btn.vr-open {
      animation: none;
    }
    #vr-chat-btn.vr-open::before,
    #vr-chat-btn.vr-open::after {
      animation: none;
      opacity: 0;
    }
    #vr-chat-btn .vr-icon-chat,
    #vr-chat-btn .vr-icon-close {
      position: absolute;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
    }
    #vr-chat-btn:not(.vr-open) .vr-icon-chat {
      animation: vrWiggle 3.2s ease-in-out infinite;
      transform-origin: center;
    }
    #vr-chat-btn .vr-icon-close {
      opacity: 0;
      transform: rotate(-90deg) scale(0.6);
    }
    #vr-chat-btn.vr-open .vr-icon-chat {
      opacity: 0;
      transform: rotate(90deg) scale(0.6);
    }
    #vr-chat-btn.vr-open .vr-icon-close {
      opacity: 1;
      transform: rotate(0deg) scale(1);
    }
    #vr-chat-btn .vr-dot {
      transform-origin: center;
      animation: vrDotBounce 1.2s ease-in-out infinite;
    }
    #vr-chat-btn .vr-dot-2 { animation-delay: 0.16s; }
    #vr-chat-btn .vr-dot-3 { animation-delay: 0.32s; }
    #vr-chat-badge {
      position: fixed;
      bottom: 34px;
      right: 92px;
      background: #0f172a;
      color: #f8fafc;
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      font-size: 13px;
      font-weight: 500;
      padding: 7px 12px;
      border-radius: 8px;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.18);
      z-index: 99998;
      pointer-events: none;
    }
    #vr-chat-box {
      position: fixed;
      bottom: 92px;
      right: 24px;
      width: 376px;
      max-width: calc(100vw - 32px);
      height: 500px;
      max-height: calc(100vh - 120px);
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
    #vr-chat-close {
      background: none;
      border: none;
      color: #cbd5e1;
      font-size: 22px;
      line-height: 1;
      padding: 4px;
      cursor: pointer;
    }
    #vr-chat-close:hover { color: #ffffff; }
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
    .vr-bot { background: #ffffff; color: #1e293b; border: 1px solid #e2e8f0; align-self: flex-start; }
    .vr-user { background: #0891B2; color: #ffffff; align-self: flex-end; }
    .vr-meta { font-size: 10px; color: #64748b; margin-top: 6px; white-space: normal; }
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
    }
    @media (prefers-reduced-motion: reduce) {
      #vr-chat-btn,
      #vr-chat-btn::before,
      #vr-chat-btn::after,
      #vr-chat-btn .vr-icon-chat,
      #vr-chat-btn .vr-dot {
        animation: none !important;
      }
      #vr-chat-btn,
      #vr-chat-btn .vr-icon-chat,
      #vr-chat-btn .vr-icon-close {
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
    <svg class="vr-icon-chat" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12.2c0 4.1-3.8 7.3-8.5 7.3-1.1 0-2.2-.2-3.2-.5L5 20.5l1.1-3.4A6.9 6.9 0 0 1 4 12.2C4 8.1 7.8 4.8 12.5 4.8S21 8.1 21 12.2z"></path>
      <circle class="vr-dot vr-dot-1" cx="8.6" cy="12.2" r="1.4" fill="currentColor" stroke="none"></circle>
      <circle class="vr-dot vr-dot-2" cx="12.5" cy="12.2" r="1.4" fill="currentColor" stroke="none"></circle>
      <circle class="vr-dot vr-dot-3" cx="16.4" cy="12.2" r="1.4" fill="currentColor" stroke="none"></circle>
    </svg>
    <svg class="vr-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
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
      <button id="vr-chat-close" type="button" aria-label="Close chat">&times;</button>
    </div>
    <div id="vr-chat-messages">
      <div class="vr-msg vr-bot">Hi! Ask me anything about Vishal's GenAI &amp; LLMOps skills, RAG projects, or experience.</div>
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

  btn.addEventListener("click", () => {
    setOpen(box.style.display !== "flex");
  });
  document.getElementById("vr-chat-close").addEventListener("click", () => {
    setOpen(false);
  });

  const messagesEl = document.getElementById("vr-chat-messages");
  const inputEl = document.getElementById("vr-chat-input");
  const sendBtn = document.getElementById("vr-chat-send");

  function appendMsg(text, sender, modelTag) {
    const div = document.createElement("div");
    div.className = `vr-msg ${sender === "user" ? "vr-user" : "vr-bot"}`;
    div.textContent = text;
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

  async function sendMessage(query) {
    const trimmed = (query || "").trim();
    if (!trimmed) return;
    appendMsg(trimmed, "user");
    inputEl.value = "";
    sendBtn.disabled = true;

    const loadingEl = appendMsg("Searching resume & reranking...", "bot");

    try {
      const endpoint = `${SPACE_URL}/gradio_api/call/chat`;
      const postRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [trimmed] }),
      });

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
      const sseText = await sseRes.text();
      const result = parseSseResult(sseText);

      loadingEl.remove();
      if (typeof result === "string") {
        appendMsg(result, "bot", "LangGraph RAG");
      } else {
        appendMsg(
          (result && result.reply) || "No answer returned.",
          "bot",
          (result && result.model) || "LangGraph RAG"
        );
      }
    } catch (err) {
      loadingEl.textContent =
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
