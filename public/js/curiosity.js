
/* Little Universe / curiosity.js (classic script) */

/* ---------- Curiosity ---------- */
let sub = "disc",
    cur = null,
    qz = null,
    qa = null,
    chal = null,
    showHint = false,
    chat = [],
    busy = false,
    ai = undefined,
    aiWhy = "";

const curFact = () => cur || (cur = daily());

function markSeen(id) {
  S.seen = S.seen.filter(x => x !== id).concat(id).slice(-30);
  save();
}

function curiosity() {
  if (sub === "ai") sub = "disc";

  const subs = [
    ["disc", "Discover", "curiosity"],
    ["quiz", "Quiz", "help"],
    ["code", "Challenge", "code"],
    ["favs", "Saved" + (S.favs.length ? " (" + S.favs.length + ")" : ""), "bookmark"]
  ];

  const CI = {
    Space: "curiosity",
    Science: "flask",
    Tech: "chip",
    CS: "code"
  };

  let body = "";

  if (sub === "disc") {
    const f = curFact();
    markSeen(f.id);
    const fv = S.favs.includes(f.id);

    body = `
      <div class="tiles">
        ${Object.keys(CI).map((c, i) => `
          <button class="tile t${i}" data-cat="${c}">
            <span class="ti">${ic(CI[c], 22)}</span>
            <b>${c}</b>
            <span>${ALL.filter(x => x.c === c).length} curated topics + explore with AI</span>
          </button>
        `).join("")}
      </div>

      <article class="card">
        <span class="badge">Explore anything</span>
        <h2>What are you curious about?</h2>
        <p class="mute">Ask Titi AI about any subject, idea or question.</p>

        <form id="cf" class="composer">
          <input id="cq" maxlength="600"
            placeholder="Ask about anything..."
            aria-label="Explore a topic">
          <button class="send" aria-label="Explore">
            ${ic("send", 20)}
          </button>
        </form>
      </article>

      <article class="card">
        <div class="fh">
          <span class="orbi">${ic(CI[f.c] || "curiosity", 28)}</span>
          <div>
            <span class="chip c1">${f.c}</span>
            <div class="mute small">Curated discovery</div>
          </div>
        </div>

        <h2>${esc(f.t)}</h2>
        <p>${esc(f.b)}</p>

        <div class="row">
          <button class="btn" id="rnd">
            ${ic("shuffle", 18)} Random topic
          </button>

          <button class="btn ghost" id="fav">
            ${ic("bookmark", 18)} ${fv ? "Remove from saved" : "Save this"}
          </button>

          <button class="btn ghost"
            data-ask="Explain ${esc(f.t)} in detail and give me some fascinating related facts.">
            Explore with AI
          </button>
        </div>
      </article>
    `;
  }

  if (sub === "quiz") {
    if (!qz) qz = pick(QUIZ);

    body = `
      <article class="card">
        <span class="badge">${ic("help", 16)} Quick quiz</span>
        <h2>${esc(qz.q)}</h2>

        ${qz.o.map((o, i) => `
          <button class="opt ${qa !== null ? (i === qz.a ? "ok" : i === qa ? "no" : "") : ""}"
            data-q="${i}" ${qa !== null ? "disabled" : ""}>
            <span class="let">${"ABC"[i]}</span>
            ${esc(o)}${qa !== null && i === qz.a ? " ✓" : ""}
          </button>
        `).join("")}

        ${qa !== null ? `
          <div class="fb ${qa === qz.a ? "good" : "bad"}">
            <b>${qa === qz.a ? "Correct!" : "Not quite."}</b> ${esc(qz.e)}
          </div>
          <button class="btn" id="nq">Next question ${ic("arrow", 16)}</button>
        ` : ""}

        <p class="mute small" style="margin-top:12px">
          Your quiz score so far: ${S.quiz.r} of ${S.quiz.t}
        </p>
      </article>
    `;
  }

  if (sub === "code") {
    if (!chal) chal = pick(CHAL);

    body = `
      <article class="card">
        <span class="badge">${ic("code", 16)} Beginner challenge</span>
        <div class="codebox">
          <div class="dots"><i></i><i></i><i></i></div>
          <h3>${esc(chal.t)}</h3>
          <p>${esc(chal.b)}</p>
        </div>
        <p class="mute">Try it in any language, on paper, or ask Titi AI for help.</p>
        <div class="row">
          <button class="btn ghost" id="hint">${showHint ? "Hide hint" : "Show hint"}</button>
          <button class="btn" id="nc">Another challenge</button>
          <button class="btn ghost" data-go="ai">${ic("ai", 18)} Ask Titi AI</button>
        </div>
        ${showHint ? `<div class="fb good"><b>Hint:</b> ${esc(chal.h)}</div>` : ""}
      </article>
    `;
  }

  if (sub === "favs") {
    body = S.favs.length ? `
      <div class="masonry">
        ${S.favs.map(id => ALL.find(x => x.id === id))
          .filter(Boolean)
          .map(f => `
            <article class="card">
              <span class="chip c1">${f.c}</span>
              <h3 style="margin-top:8px">${esc(f.t)}</h3>
              <p>${esc(f.b)}</p>
              <button class="btn ghost" data-unfav="${f.id}">Remove</button>
            </article>
          `).join("")}
      </div>
    ` : `
      <div class="empty">
        ${ic("bookmark", 30)}
        <p>No saved discoveries yet. Tap "Save this" on one you like.</p>
      </div>
    `;
  }

  return `
    ${hd("curiosity", "Curiosity Corner", "Discoveries, quizzes and challenges.", scSpace())}
    <div class="seg" role="group" aria-label="Curiosity sections">
      ${subs.map(([k, l, i]) => `
        <button data-sub="${k}" aria-pressed="${k === sub}">
          ${ic(i, 16)} ${l}
        </button>
      `).join("")}
    </div>
    <div style="height:16px"></div>
    ${body}
  `;
}

const SUG = [
  "Explain black holes to me.",
  "Teach me something about Computer Science.",
  "Give me a coding challenge.",
  "Tell me something fascinating."
];
 
/* ---------- Safe AI Markdown Renderer ---------- */

function renderAIText(text) {
  const inline = (value) => {
    let safe = esc(value);

    // Inline code
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Bold
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/__(.+?)__/g, "<strong>$1</strong>");

    // Italics
    safe = safe.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    safe = safe.replace(/_([^_\n]+)_/g, "<em>$1</em>");

    return safe;
  };

  const lines = String(text).split(/\r?\n/);
  const output = [];
  let list = null;

  function closeList() {
    if (list) {
      output.push(list === "ul" ? "</ul>" : "</ol>");
      list = null;
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed) {
      closeList();
      continue;
    }

    // Bullet lists
    const bullet = trimmed.match(/^[-*]\s+(.+)/);

    if (bullet) {
      if (list !== "ul") {
        closeList();
        output.push("<ul>");
        list = "ul";
      }

      output.push(`<li>${inline(bullet[1])}</li>`);
      continue;
    }

    // Numbered lists
    const numbered = trimmed.match(/^\d+[.)]\s+(.+)/);

    if (numbered) {
      if (list !== "ol") {
        closeList();
        output.push("<ol>");
        list = "ol";
      }

      output.push(`<li>${inline(numbered[1])}</li>`);
      continue;
    }

    closeList();

    // Headings
    const heading = trimmed.match(/^(#{1,3})\s+(.+)/);

    if (heading) {
      const level = heading[1].length;
      output.push(
        `<h${level + 2}>${inline(heading[2])}</h${level + 2}>`
      );
      continue;
    }

    // Normal paragraphs
    output.push(`<p>${inline(trimmed)}</p>`);
  }

  closeList();

  return output.join("");
}


/* ---------- Titi AI ---------- */

function renderSources(sources) {
  if (!Array.isArray(sources) || !sources.length) return "";

  const links = sources.map(source => {
    try {
      const url = new URL(source.url);

      if (url.protocol !== "https:" && url.protocol !== "http:") {
        return "";
      }

      return `
        <a class="source-link"
           href="${esc(url.href)}"
           target="_blank"
           rel="noopener noreferrer">
          <span>${esc(source.title || "Read source")}</span>
          <span class="source-arrow">↗</span>
        </a>
      `;
    } catch (e) {
      return "";
    }
  }).join("");

  if (!links.trim()) return "";

  return `
    <div class="ai-sources">
      <p class="source-heading">Explore the sources</p>
      <div class="source-list">${links}</div>
    </div>
  `;
}

function titiai() {
  const off = ai === null;

  const messages = chat.length
    ? chat.map(m => {
        const sourcesHTML =
          m.r === "a" && !m.err
            ? renderSources(m.sources)
            : "";

        return `
          <div class="mrow ${m.r}">
            ${m.r === "a" ? `<span class="av">${mascot(24)}</span>` : ""}

            <div style="min-width:0;flex:1">
              <div class="msg ${m.r}">
  ${m.r === "a"
    ? renderAIText(m.c || "\u2026")
    : esc(m.c || "\u2026")}
</div>
              ${sourcesHTML}
            </div>
          </div>
        `;
      }).join("")
    : `
      <div class="mrow a">
        <span class="av">${mascot(24)}</span>
        <div class="msg a">
          Hi Titi! I can explain black holes, break down code, or find you something fascinating. Pick a question below or ask your own.
        </div>
      </div>
    `;

  return `
    <section class="aihero">
      <span class="orb">${mascot(50)}</span>
      <div>
        <h1>Titi AI</h1>
        <p>Your curious learning companion for space, science, tech and Computer Science.</p>
      </div>
    </section>

    <section class="card">
      <p class="mute small">
        Powered by cloud AI and live web search when needed.
        Answers can contain mistakes, so always verify important information.
      </p>

      <div class="chat" id="chat" aria-live="polite">
        ${messages}
      </div>

      ${off ? `
        <div class="confirm">
          <b>Titi AI isn't connected right now.</b><br>
          ${aiWhy === "denied"
            ? "The AI service could not be reached."
            : "The AI service is unavailable. Check your internet connection and try again."
          }
          <div class="row" style="margin-top:8px">
            <button class="btn" id="retry-ai">Check connection again</button>
            <button class="btn ghost" data-go="curiosity">Go to Curiosity Corner</button>
          </div>
        </div>
      ` : ""}

      <div class="sugg">
        ${SUG.map(q => `
          <button data-ask="${q}" ${off || busy ? "disabled" : ""}>
            ${q}
          </button>
        `).join("")}
      </div>

      <form id="af" class="composer" autocomplete="off">
        <input id="ai" maxlength="600"
          placeholder="Ask Titi AI anything…"
          aria-label="Question" ${off ? "disabled" : ""}>

        <button class="send" aria-label="Send message"
          ${busy || off ? "disabled" : ""}>
          ${ic("send", 20)}
        </button>
      </form>

      ${chat.length ? `
        <div style="margin-top:10px">
          <button class="btn ghost sm" id="clr">Clear chat</button>
        </div>
      ` : ""}
    </section>
  `;
}
