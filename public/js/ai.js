/* Little Universe / ai.js */

async function aiCall(messages) {
  let r;

  try {
    r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });
  } catch (e) {
    throw Object.assign(new Error("Network error"), { code: "network" });
  }

  if (r.status === 429) {
    throw Object.assign(new Error("Rate limited"), { code: "rate_limited" });
  }

  if (r.status === 503) {
    throw Object.assign(new Error("Service unavailable"), { code: "unavailable" });
  }

  if (!r.ok) {
    throw Object.assign(new Error("Request failed"), { code: "failed" });
  }

  return r.json();
}

async function probe() {
  try {
    const r = await fetch("/api/health");
    if (!r.ok) throw new Error("Health check failed");

    const h = await r.json();

    if (h && h.ai) {
      ai = aiCall;
      aiWhy = "";
    } else {
      ai = null;
      aiWhy = "missing";
    }
  } catch (e) {
    ai = null;
    aiWhy = "missing";
  }
}

function probeAI() {
  if (ai !== undefined) return;

  probe().then(() => {
    if (tab === "ai" && !busy) render();
  });
}

function buildMessages() {
  const msgs = [];

  chat
    .filter(m => !m.err && m.c)
    .slice(-10)
    .forEach(m => {
      const role = m.r === "u" ? "user" : "assistant";
      const content = m.c.slice(0, 1800);

      if (msgs.length && msgs[msgs.length - 1].role === role) {
        msgs[msgs.length - 1].content += "\n" + content;
      } else {
        msgs.push({ role, content });
      }
    });

  while (msgs.length && msgs[0].role !== "user") {
    msgs.shift();
  }

  return msgs;
}

async function ask(text) {
  text = text.trim();

  if (!text || busy) return;

  chat.push({ r: "u", c: text });
  busy = true;
  render();

  try {
    if (ai === undefined) {
      await probe();
    }

    if (!ai) {
      throw Object.assign(
        new Error("AI service unavailable"),
        { code: "unavailable" }
      );
    }

    chat.push({ r: "a", c: "" });
    render();

    const res = await ai(buildMessages());

    const last = chat[chat.length - 1];

    if (last && last.r === "a" && !last.c) {
      last.c = (res && res.text) ||
        "I couldn't generate an answer. Please try again.";

      // Keep source information separate from the answer.
      last.sources = Array.isArray(res && res.sources)
        ? res.sources
        : [];
    }
  } catch (e) {
    const last = chat[chat.length - 1];

    if (last && last.r === "a" && !last.c) {
      chat.pop();
    }

    const code = e && e.code;

    if (code === "unavailable") {
      ai = null;
      aiWhy = "missing";

      chat.push({
        r: "a",
        err: 1,
        c: "Titi AI isn't connected right now. Your question is still here, so you can try again when the service is available."
      });
    } else if (code === "rate_limited") {
      chat.push({
        r: "a",
        err: 1,
        c: "There have been too many requests in a short time. Please wait a moment and try again."
      });
    } else {
      chat.push({
        r: "a",
        err: 1,
        c: "Something went wrong, so I couldn't answer that just now. Please try again."
      });
    }
  }

  busy = false;
  render();
}
