(function () {
  const SPACE_BASE = "https://hf.space";
  const style = document.createElement("style");
  style.textContent = `
    #vr-chat-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 58px;
      height: 58px;
      border-radius: 50%;
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: #fff;
      border: none;
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.4);
      cursor: pointer;
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #vr-chat-btn:hover {
      transform: scale(1.07);
      box-shadow: 0 10px 28px rgba(37, 99, 235, 0.55);
    }
    #vr-chat-badge {
      position: fixed;
      bottom: 34px;
      right: 92px;
      background: #0f172a;
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 13px;
      padding: 7px 12px;
      border-radius: 8px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.2);
      z-index: 99998;
      pointer-events: none;
    }
    #vr-chat-box {
      position: fixed;
      bottom: 94px;
      right: 24px;
      width: 370px;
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
      font-family: system-ui, -apple-system, sans-serif;
    }
    #vr-chat-header {
      background: linear-gradient(135deg, #0f172a, #1e293b);
      color: #ffffff;
      padding: 14px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    #vr-chat-header h4 { margin: 0; font-size: 15px; font-weight: 600; }
    #vr-chat-header span { font-size: 11px; color: #94a3b8; display: block; }
    #vr-chat-close { background: none; border: none; color: #cbd5e1; font-size: 20px; cursor: pointer; }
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
      max-width: 85%;
      padding: 10px 13px;
      border-radius: 12px;
      font-size: 13.5px;
      line-height: 1.45;
      word-wrap: break-word;
    }
    .vr-bot { background: #ffffff; color: #1e293b; border: 1px solid #e2e8f0; align-self: flex-start; }
    .vr-user { background: #2563eb; color: #ffffff; align-self: flex-end; }
    .vr-meta { font-size: 10px; color: #64748b; margin-top: 5px; }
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
    }
    .vr-chip:hover { background: #e2e8f0; }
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
    #vr-chat-send {
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 0 14px;
      font-weight: 600;
      cursor: pointer;
    }
    #vr-chat-send:disabled { opacity: 0.6; cursor: not-allowed; }
  `;
  document.head.appendChild(style);

  const badge = document.createElement("div");
  badge.id = "vr-chat-badge";
  badge.textContent = "Ask AI about Vishal's Resume ✨";

  const btn = document.createElement("button");
  btn.id = "vr-chat-btn";
  btn.setAttribute("aria-label", "Open Resume Chatbot");
  btn.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`;

  const box = document.createElement("div");
  box.id = "vr-chat-box";
  box.innerHTML = `
    <div id="vr-chat-header">
      <div>
        <h4>Vishal's Resume AI</h4>
        <span>LangGraph · Qdrant · FlashRank RAG</span>
      </div>
      <button id="vr-chat-close">&times;</button>
    </div>
    <div id="vr-chat-messages">
      <div class="vr-msg vr-bot">
        Hi! I'm Vishal's AI Resume Assistant. Ask me anything about his GenAI & LLMOps skills, RAG projects, or experience.
      </div>
    </div>
    <div id="vr-chips">
      <button class="vr-chip" data-q="Summarize Vishal's GenAI & LLMOps stack">GenAI & LLMOps Stack</button>
      <button class="vr-chip" data-q="Tell me about Vishal's Production RAG project">Production RAG Project</button>
      <button class="vr-chip" data-q="What companies and roles has Vishal worked in?">Experience & Roles</button>
    </div>
    <form id="vr-chat-form">
      <input id="vr-chat-input" type="text" placeholder="Ask about Vishal's resume..." required />
      <button id="vr-chat-send" type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(badge);
  document.body.appendChild(btn);
  document.body.appendChild(box);

  btn.addEventListener("click", () => {
    const isOpen = box.style.display === "flex";
    box.style.display = isOpen ? "none" : "flex";
    badge.style.display = isOpen ? "block" : "none";
  });
  document.getElementById("vr-chat-close").addEventListener("click", () => {
    box.style.display = "none";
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

  let gradClient = null;

  async function getClient() {
    if (!gradClient) {
      const { Client } = await import(
        "https://jsdelivr.net"
      );
      gradClient = await Client.connect("vish7254/vishal-resume-bot");
    }
    return gradClient;
  }

  const SPACE_URL =
    "https://" +
    "vish7254-vishal-resume-bot" +
    ".hf.space";

  async function sendMessage(query) {
    if (!query.trim()) return;
    appendMsg(query, "user");
    inputEl.value = "";
    sendBtn.disabled = true;

    const loadingEl = appendMsg("Searching resume & reranking...", "bot");

    try {
      const endpoint = SPACE_URL + "/gradio_api/call/chat";
      const postRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [query] }),
      });

      if (!postRes.ok) {
        throw new Error("HTTP " + postRes.status);
      }

      const { event_id } = await postRes.json();
      const sseRes = await fetch(endpoint + "/" + event_id);
      const sseText = await sseRes.text();

      const dataLine = sseText.split("\n").find((l) => l.startsWith("data: "));
      if (!dataLine) {
        throw new Error("Empty stream response");
      }

      const parsed = JSON.parse(dataLine.replace("data: ", ""));
      const result = Array.isArray(parsed) ? parsed[0] : parsed;

      loadingEl.remove();
      appendMsg(
        result.reply || "No answer returned.",
        "bot",
        result.model || "LangGraph RAG"
      );
    } catch (err) {
      loadingEl.textContent =
        "Error: " + (err.message || err) + ". Wait 15s and retry if Space was waking up.";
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


