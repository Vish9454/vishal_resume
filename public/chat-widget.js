(function () {
  const SPACE_URL = "https://vish7254-vishal-resume-bot.hf.space";
  const SPACE_PAGE_URL = "https://huggingface.co/spaces/vish7254/vishal-resume-bot/";

  const style = document.createElement("style");
  style.textContent = `
    #vr-chat-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: linear-gradient(135deg, #00B4D9, #0891B2);
      color: #fff;
      border: none;
      box-shadow: 0 8px 24px rgba(8, 145, 178, 0.35);
      cursor: pointer;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #vr-chat-btn:hover {
      transform: scale(1.06);
      box-shadow: 0 10px 28px rgba(8, 145, 178, 0.48);
    }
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
    #vr-chat-header a {
      font-size: 11px;
      color: #67e8f9;
      text-decoration: none;
      display: inline-block;
      margin-top: 2px;
    }
    #vr-chat-header a:hover { text-decoration: underline; }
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
  btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`;

  const box = document.createElement("div");
  box.id = "vr-chat-box";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Vishal's Resume Assistant");
  box.innerHTML = `
    <div id="vr-chat-header">
      <div>
        <h4>Vishal's Resume Assistant</h4>
        <a href="${SPACE_PAGE_URL}" target="_blank" rel="noopener noreferrer">LangGraph · Qdrant · FlashRank on Hugging Face ↗</a>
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
