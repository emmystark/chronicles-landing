(function () {
  "use strict";

  // ── Config from script tag ──────────────────────────────────────────────────
  const script = document.currentScript ||
    Array.from(document.querySelectorAll("script")).find(s => s.src.includes("widget.js"));

  const ORG_ID   = script?.getAttribute("data-org-id");
  const API_BASE = (script?.getAttribute("data-api-base") || "https://backend.providiustech.com")
    .replace(/\/$/, "");
  const PRIMARY  = script?.getAttribute("data-color") || "#14A085";
  const GREETING = script?.getAttribute("data-greeting") || "Hi! How can we help you today?";
  const BOT_NAME = script?.getAttribute("data-bot-name") || "Support";
  const POSITION = script?.getAttribute("data-position") || "right"; // "left" | "right"

  if (!ORG_ID) {
    console.error("[Providius Widget] Missing data-org-id on script tag.");
    return;
  }

  // ── Session ─────────────────────────────────────────────────────────────────
  const SESSION_KEY = `pv_session_${ORG_ID}`;
  let sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    // No wc- prefix here — backend adds it when keying the broadcaster room
    sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(SESSION_KEY, sessionId);
  }

  // ── State ───────────────────────────────────────────────────────────────────
  let isOpen       = false;
  let isTyping     = false;
  let unreadCount  = 0;
  let wsConnection = null;
  let wsReconnectTimer = null;
  const messages   = [];

  // ── Styles ──────────────────────────────────────────────────────────────────
  const style = document.createElement("style");
  style.textContent = `
    #pv-widget-root * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 0; padding: 0; }
    #pv-widget-root { position: fixed; ${POSITION}: 24px; bottom: 24px; z-index: 2147483647; display: flex; flex-direction: column; align-items: ${POSITION === "right" ? "flex-end" : "flex-start"}; }
    
    #pv-bubble { width: 56px; height: 56px; border-radius: 50%; background: ${PRIMARY}; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(0,0,0,0.18); transition: transform 0.2s ease, box-shadow 0.2s ease; flex-shrink: 0; position: relative; border: none; outline: none; }
    #pv-bubble:hover { transform: scale(1.08); box-shadow: 0 6px 24px rgba(0,0,0,0.22); }
    
    #pv-badge { position: absolute; top: -3px; right: -3px; min-width: 18px; height: 18px; background: #EF4444; color: white; font-size: 10px; font-weight: 700; border-radius: 9px; display: flex; align-items: center; justify-content: center; padding: 0 4px; display: none; }
    
    #pv-window { width: 360px; height: 520px; background: white; border-radius: 20px; box-shadow: 0 12px 48px rgba(0,0,0,0.18); margin-bottom: 12px; display: none; flex-direction: column; overflow: hidden; border: 1px solid rgba(0,0,0,0.06); }
    #pv-window.pv-open { display: flex; animation: pvSlideUp 0.25s cubic-bezier(0.16,1,0.3,1); }
    @keyframes pvSlideUp { from { opacity: 0; transform: translateY(16px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
    
    #pv-header { background: ${PRIMARY}; padding: 16px 18px; display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
    #pv-avatar { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.25); display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 14px; flex-shrink: 0; }
    #pv-header-text { flex: 1; }
    #pv-header-name { color: white; font-weight: 700; font-size: 14px; }
    #pv-header-status { color: rgba(255,255,255,0.8); font-size: 11px; margin-top: 1px; display: flex; align-items: center; gap: 4px; }
    #pv-header-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ADE80; display: inline-block; }
    #pv-close-btn { background: none; border: none; cursor: pointer; color: rgba(255,255,255,0.8); padding: 4px; display: flex; align-items: center; justify-content: center; border-radius: 8px; }
    #pv-close-btn:hover { color: white; background: rgba(255,255,255,0.15); }
    
    #pv-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; scroll-behavior: smooth; }
    #pv-messages::-webkit-scrollbar { width: 4px; }
    #pv-messages::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 2px; }
    
    .pv-msg { display: flex; flex-direction: column; max-width: 80%; }
    .pv-msg.pv-user { align-self: flex-end; align-items: flex-end; }
    .pv-msg.pv-bot  { align-self: flex-start; align-items: flex-start; }
    .pv-msg-bubble { padding: 10px 14px; border-radius: 18px; font-size: 13px; line-height: 1.5; word-break: break-word; }
    .pv-user .pv-msg-bubble { background: ${PRIMARY}; color: white; border-bottom-right-radius: 4px; }
    .pv-bot  .pv-msg-bubble { background: #F3F4F6; color: #1F2937; border-bottom-left-radius: 4px; }
    .pv-msg-time { font-size: 10px; color: #9CA3AF; margin-top: 3px; padding: 0 4px; }
    
    #pv-typing { display: none; align-self: flex-start; background: #F3F4F6; padding: 10px 14px; border-radius: 18px; border-bottom-left-radius: 4px; }
    #pv-typing.pv-show { display: flex; gap: 4px; align-items: center; }
    .pv-dot { width: 7px; height: 7px; border-radius: 50%; background: #9CA3AF; animation: pvBounce 1.2s infinite; }
    .pv-dot:nth-child(2) { animation-delay: 0.2s; }
    .pv-dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes pvBounce { 0%,60%,100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }
    
    #pv-footer { padding: 12px; border-top: 1px solid #F3F4F6; flex-shrink: 0; display: flex; gap: 8px; align-items: flex-end; background: white; }
    #pv-input { flex: 1; color: black; border: 1.5px solid #E5E7EB; border-radius: 12px; padding: 10px 14px; font-size: 13px; outline: none; resize: none; max-height: 100px; overflow-y: auto; line-height: 1.4; transition: border-color 0.15s; font-family: inherit; }
    #pv-input:focus { border-color: ${PRIMARY}; }
    #pv-input::placeholder { color: black; }
    #pv-send { width: 38px; height: 38px; border-radius: 10px; background: ${PRIMARY}; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: opacity 0.15s, transform 0.15s; }
    #pv-send:hover { opacity: 0.88; transform: scale(1.05); }
    #pv-send:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
    
    #pv-powered { text-align: center; padding: 6px; font-size: 10px; color: #D1D5DB; }
    
    @media (max-width: 420px) {
      #pv-window { width: calc(100vw - 24px); height: calc(100vh - 100px); border-radius: 16px; }
      #pv-widget-root { ${POSITION}: 12px; bottom: 12px; }
    }
  `;
  document.head.appendChild(style);

  // ── DOM ─────────────────────────────────────────────────────────────────────
  const root = document.createElement("div");
  root.id = "pv-widget-root";
  root.innerHTML = `
    <div id="pv-window">
      <div id="pv-header">
        <div id="pv-avatar">${BOT_NAME[0].toUpperCase()}</div>
        <div id="pv-header-text">
          <div id="pv-header-name">${BOT_NAME}</div>
          <div id="pv-header-status">
            <span id="pv-header-dot"></span>
            <span id="pv-status-label">Online</span>
          </div>
        </div>
        <button id="pv-close-btn" aria-label="Close chat">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      <div id="pv-messages"></div>
      <div id="pv-footer">
        <textarea id="pv-input" placeholder="Type a message..." rows="1" maxlength="2000"></textarea>
        <button id="pv-send" aria-label="Send">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
            <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      <div id="pv-powered">Powered by Providius</div>
    </div>
    <button id="pv-bubble" aria-label="Open chat">
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span id="pv-badge"></span>
    </button>
  `;
  document.body.appendChild(root);

  // ── Element refs ─────────────────────────────────────────────────────────────
  const elWindow   = document.getElementById("pv-window");
  const elMessages = document.getElementById("pv-messages");
  const elInput    = document.getElementById("pv-input");
  const elSend     = document.getElementById("pv-send");
  const elBubble   = document.getElementById("pv-bubble");
  const elBadge    = document.getElementById("pv-badge");
  const elTyping   = document.createElement("div");
  elTyping.id = "pv-typing";
  elTyping.innerHTML = '<div class="pv-dot"></div><div class="pv-dot"></div><div class="pv-dot"></div>';

  // ── Helpers ──────────────────────────────────────────────────────────────────
  function formatTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function scrollBottom() {
    requestAnimationFrame(() => { elMessages.scrollTop = elMessages.scrollHeight; });
  }

  function addMessage(text, role, time) {
    const isUser = role === "user";
    const div = document.createElement("div");
    div.className = `pv-msg ${isUser ? "pv-user" : "pv-bot"}`;
    div.innerHTML = `
      <div class="pv-msg-bubble">${escapeHtml(text)}</div>
      <div class="pv-msg-time">${time || formatTime()}</div>
    `;
    elMessages.insertBefore(div, elTyping);
    scrollBottom();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showTyping() {
    if (!elMessages.contains(elTyping)) elMessages.appendChild(elTyping);
    elTyping.classList.add("pv-show");
    scrollBottom();
  }

  function hideTyping() {
    elTyping.classList.remove("pv-show");
  }

  function setBadge(count) {
    unreadCount = count;
    if (count > 0 && !isOpen) {
      elBadge.textContent = count > 9 ? "9+" : count;
      elBadge.style.display = "flex";
    } else {
      elBadge.style.display = "none";
    }
  }

  // ── WebSocket for receiving agent replies live ────────────────────────────
// ── WebSocket for receiving agent replies live ────────────────────────────
// Replace your entire WebSocket section with this:

// ── WebSocket for receiving agent replies live ────────────────────────────
function connectWs() {
  if (wsConnection && (wsConnection.readyState === WebSocket.OPEN || wsConnection.readyState === WebSocket.CONNECTING)) {
    return;
  }

  const wsBase = API_BASE.replace(/^http/, "ws");
  const url = `${wsBase}/api/v1/webchat/ws/${sessionId}`;

  wsConnection = new WebSocket(url);

  wsConnection.onopen = () => {
    console.log(`[Providius Widget] WS connected for session ${sessionId}`);
  };

  wsConnection.onmessage = (ev) => {
    try {
      if (typeof ev.data === "string" && ev.data.trim() === "ping") {
      wsConnection.send("pong");
      return;
    }
      const data = JSON.parse(ev.data);
      if (data.type === "agent_reply" || data.type === "human_reply") {
        hideTyping();
        addMessage(data.text, "bot", data.time || formatTime());
        if (!isOpen) setBadge(unreadCount + 1);
      }
    } catch (e) {
      console.error("[Providius Widget] WS message error", e);
    }
  };

  wsConnection.onclose = () => {
    console.log("[Providius Widget] WS closed, reconnecting in 4s...");
    wsReconnectTimer = setTimeout(connectWs, 4000);
  };

  wsConnection.onerror = (err) => {
    console.error("[Providius Widget] WS error", err);
    wsConnection?.close();
  };
}
  // ── Open / close ─────────────────────────────────────────────────────────────
  function openWidget() {
    isOpen = true;
    elWindow.classList.add("pv-open");
    setBadge(0);
    // Ensure typing indicator anchor is in the DOM before first message
    if (!elMessages.contains(elTyping)) elMessages.appendChild(elTyping);
    if (messages.length === 0) {
      addMessage(GREETING, "bot", formatTime());
      messages.push({ role: "bot", text: GREETING });
    }
    elInput.focus();
    connectWs();
  }

  function closeWidget() {
    isOpen = false;
    elWindow.classList.remove("pv-open");
  }

  elBubble.addEventListener("click", () => isOpen ? closeWidget() : openWidget());
  document.getElementById("pv-close-btn").addEventListener("click", closeWidget);

  // ── Send message ──────────────────────────────────────────────────────────────
  async function sendMessage() {
    const text = elInput.value.trim();
    if (!text || isTyping) return;

    elInput.value = "";
    elInput.style.height = "auto";
    addMessage(text, "user", formatTime());
    messages.push({ role: "user", text });
    isTyping = true;
    elSend.disabled = true;
    showTyping();

    try {
      const res = await fetch(`${API_BASE}/api/v1/webchat/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          org_id:      ORG_ID,
          session_id:  sessionId,
          sender_name: "Website Visitor",
          text,
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();

      hideTyping();
      if (data.reply?.text) {
        addMessage(data.reply.text, "bot", data.reply.time);
        messages.push({ role: "bot", text: data.reply.text });
        if (!isOpen) setBadge(unreadCount + 1);
      }
    } catch {
      hideTyping();
      addMessage("Sorry, something went wrong. Please try again.", "bot", formatTime());
    } finally {
      isTyping = false;
      elSend.disabled = false;
      elInput.focus();
    }
  }

  elSend.addEventListener("click", sendMessage);
  elInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Auto-resize textarea
  elInput.addEventListener("input", () => {
    elInput.style.height = "auto";
    elInput.style.height = Math.min(elInput.scrollHeight, 100) + "px";
  });

  // Connect WS immediately on load — not just on open
  // This ensures agent replies arrive even when widget is closed
  connectWs();

})();