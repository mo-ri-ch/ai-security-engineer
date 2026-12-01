// sec.js — this course's own activities (loaded after common.js, so addReset is available).
//
//  Sorting rows (file each item under one answer):
//    <div class="sort"> <div class="sort-row" data-ans="C" data-why="Why, shown after a pick">
//      <div class="item">…</div> <div class="pick"><button data-v="C">…</button>…</div> </div> … </div>
//
//  Practice problems:
//    <div class="prob" data-ans="12">            a typed number (data-tol for a range)
//    <div class="prob" data-ans="B">             or option buttons: <div class="opts"><button data-v="B">…</button></div>
//      <div class="pq">question</div> <div class="prow">[input or .opts] <button class="check">Check</button>
//      <button class="show">Show working</button></div> <div class="hint" hidden>…</div> <div class="work" hidden>…</div>
//
//  Home page: <div class="certmap" id="certMap"></div> → certifications, and the lessons that prepare for each.

function setupSorts() {
  document.querySelectorAll(".sort").forEach(sort => {
    const rows = [...sort.querySelectorAll(".sort-row")];
    let score = sort.parentElement.querySelector(".sort-score");
    if (!score) { score = document.createElement("div"); score.className = "sort-score"; sort.after(score); }
    const state = new Map();
    function render() {
      const right = [...state.values()].filter(Boolean).length;
      score.textContent = state.size ? `${right} of ${rows.length} right` + (right === rows.length ? " ✓ All sorted." : "") : "";
    }
    rows.forEach(row => {
      const why = document.createElement("div"); why.className = "why"; row.appendChild(why);
      row.querySelectorAll(".pick button").forEach(b => b.addEventListener("click", () => {
        row.querySelectorAll(".pick button").forEach(x => x.classList.remove("right", "wrong"));
        const ok = b.dataset.v === row.dataset.ans;
        b.classList.add(ok ? "right" : "wrong");
        why.textContent = (ok ? "Right. " : "Not quite. ") + (row.dataset.why || "");
        if (!state.has(row) || ok) state.set(row, ok);
        render();
      }));
    });
    addReset(sort, () => {
      rows.forEach(row => { row.querySelectorAll(".pick button").forEach(x => x.classList.remove("right", "wrong")); row.querySelector(".why").textContent = ""; });
      state.clear(); render();
    });
  });
}

function setupProbs() {
  const boxes = new Set();
  document.querySelectorAll(".prob").forEach(p => {
    const input = p.querySelector("input"), opts = [...p.querySelectorAll(".opts button")];
    const check = p.querySelector(".check"), show = p.querySelector(".show");
    const hint = p.querySelector(".hint"), work = p.querySelector(".work");
    const res = document.createElement("div"); res.className = "res"; (work || hint || p.lastElementChild).before(res);
    let picked = null;
    opts.forEach(b => b.addEventListener("click", () => {
      opts.forEach(x => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true"); picked = b.dataset.v;
      if (!check) grade();
    }));
    function grade() {
      let ok;
      if (input) {
        const v = parseFloat(String(input.value).replace(/,/g, "")), want = parseFloat(p.dataset.ans), tol = parseFloat(p.dataset.tol || "0");
        if (isNaN(v)) { res.textContent = "Type a number first."; res.className = "res bad"; return; }
        ok = Math.abs(v - want) <= tol + 1e-9;
      } else {
        if (picked == null) { res.textContent = "Pick an answer first."; res.className = "res bad"; return; }
        ok = picked === p.dataset.ans;
      }
      res.textContent = ok ? "✓ Right." : "Not yet. Look at the hint, then try again.";
      res.className = "res " + (ok ? "good" : "bad");
      if (hint) hint.hidden = ok;
      p.classList.toggle("solved", ok);
    }
    if (check) check.addEventListener("click", grade);
    if (input) input.addEventListener("keydown", e => { if (e.key === "Enter") grade(); });
    if (show && work) show.addEventListener("click", () => { work.hidden = !work.hidden; show.textContent = work.hidden ? "Show working" : "Hide working"; });
    p._reset = () => {
      if (input) input.value = ""; picked = null;
      opts.forEach(x => x.setAttribute("aria-pressed", "false"));
      res.textContent = ""; res.className = "res"; p.classList.remove("solved");
      if (hint) hint.hidden = true;
      if (work) { work.hidden = true; if (show) show.textContent = "Show working"; }
    };
    const box = p.closest(".activity"); if (box) boxes.add(box);
  });
  boxes.forEach(box => addReset(box.firstElementChild, () => box.querySelectorAll(".prob").forEach(p => p._reset())));
}

// ---------- Home page: which lessons prepare for which certification ----------
const CERT_STAGES = [
  { when: "1 · During the course", certs: ["Security+", "AZ-500", "SC-200"] },
  { when: "2 · At the end of the course", certs: ["SecAI+", "AI-102", "SC-300", "CKS", "ISO 42001"] },
  { when: "3 · Next steps, with some experience", certs: ["SC-100", "HTB COAE"] },
  { when: "4 · After about 5 years of experience", certs: ["CISSP", "AAISM"] },
];
const CERT_NAMES = {
  "Security+": "CompTIA Security+: the standard first security certification.",
  "AZ-500": "Microsoft Azure Security Engineer Associate.",
  "SC-200": "Microsoft Security Operations Analyst: Defender, Sentinel and KQL.",
  "SC-300": "Microsoft Identity and Access Administrator: Entra.",
  "SecAI+": "CompTIA SecAI+ (launched February 2026): securing AI and using AI for security.",
  "ISO 42001": "ISO/IEC 42001 Lead Implementer: running an AI management system.",
  "AI-102": "Microsoft Azure AI Engineer Associate: building on Azure AI.",
  "CKS": "Certified Kubernetes Security Specialist: a hands-on Kubernetes security exam (needs the CKA first).",
  "SC-100": "Microsoft Cybersecurity Architect Expert: designing security across Microsoft. Needs an associate certification such as AZ-500, SC-200 or SC-300 first.",
  "HTB COAE": "Hack The Box Certified Offensive AI Expert: attacking AI systems, with permission (optional).",
  "CISSP": "ISC2 CISSP: needs 5 years of security work (pass early to become an Associate of ISC2).",
  "AAISM": "ISACA Advanced in AI Security Management: needs an active CISSP or CISM first.",
};
function setupCertMap() {
  const box = document.getElementById("certMap");
  if (!box) return;
  box.innerHTML = CERT_STAGES.map(s => `<div class="stage">${s.when}</div><div class="row">${
    s.certs.map(c => `<button type="button" data-cert="${c}" aria-pressed="false">${c}</button>`).join("")}</div>`).join("") +
    '<div class="covers" aria-live="polite">Pick a certification to see which lessons prepare you for it.</div>';
  const covers = box.querySelector(".covers");
  box.querySelectorAll("[data-cert]").forEach(b => b.addEventListener("click", () => {
    box.querySelectorAll("[data-cert]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    const c = b.dataset.cert, list = LESSONS.filter(l => (l.certs || []).includes(c));
    covers.innerHTML = `<b>${CERT_NAMES[c] || c}</b>` + (list.length
      ? `<ul>${list.map(l => `<li>${l.ready ? `<a href="lessons/${l.file}">Lesson ${l.n}: ${l.title}</a>` : `Lesson ${l.n}: ${l.title} <span class="when">(soon)</span>`}</li>`).join("")}</ul>`
      : "<br>Covered by the course as background.");
  }));
}

document.addEventListener("DOMContentLoaded", () => { setupSorts(); setupProbs(); setupCertMap(); });

// ---------- Line-by-line stepper for short code ----------
// secStepper(box, steps): box holds <pre class="sc"><code>…</code></pre>.
// steps: [{ line: 1-based line number, vars: { name: "value" }, out: "printed so far", say: "what this line did" }]
function secStepper(box, steps) {
  const code = box.querySelector("pre.sc code");
  const lines = code.textContent.replace(/\n$/, "").split("\n");
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  code.innerHTML = lines.map((l, i) => `<span class="sl" data-n="${i + 1}">${esc(l) || " "}</span>`).join("\n");
  const panel = document.createElement("div"); panel.className = "stepper";
  panel.innerHTML = '<div class="row"><button type="button" class="sb">◀ Back</button><button type="button" class="primary sn">Next line ▶</button><span class="scount"></span></div>' +
    '<p class="ssay" aria-live="polite"></p><div class="svars"></div><div class="sout-label">Output</div><pre class="sout term-out"></pre>';
  box.appendChild(panel);
  let at = 0;
  function go(i) {
    at = Math.max(0, Math.min(steps.length, i));
    const s = steps[at - 1];
    code.querySelectorAll(".sl").forEach(l => l.classList.toggle("now", !!s && +l.dataset.n === s.line));
    panel.querySelector(".sb").hidden = at === 0;
    panel.querySelector(".sn").hidden = at === steps.length;
    panel.querySelector(".sn").textContent = at === 0 ? "▶ Run the first line" : "Next line ▶";
    panel.querySelector(".scount").textContent = at ? `Step ${at} of ${steps.length}` : "";
    panel.querySelector(".ssay").textContent = s ? s.say : "Press the button to run the code one line at a time.";
    const prev = at > 1 ? steps[at - 2].vars : {};
    const vars = s ? s.vars : {};
    panel.querySelector(".svars").innerHTML = Object.keys(vars).length
      ? `<table>${Object.entries(vars).map(([k, v]) => `<tr class="${prev[k] !== v ? "hot" : ""}"><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table>`
      : '<p class="sempty">No variables yet.</p>';
    panel.querySelector(".sout").textContent = s ? s.out : "";
  }
  panel.querySelector(".sn").onclick = () => go(at + 1);
  panel.querySelector(".sb").onclick = () => go(at - 1);
  addReset(box, () => go(0));
  go(0);
}

// ---------- Spot the risks: click the risky sentences in a document, then Check ----------
// <div class="spot"><p>… <span class="s" data-risk data-why="why it's risky">risky sentence</span> <span class="s" data-why="why it's fine">fine sentence</span> …</p></div>
function setupSpots() {
  document.querySelectorAll(".spot").forEach(spot => {
    const ss = [...spot.querySelectorAll(".s")];
    const bar = document.createElement("div"); bar.className = "row"; bar.style.marginTop = "10px";
    bar.innerHTML = '<button type="button" class="primary">Check my picks</button><span class="spot-res"></span>';
    spot.after(bar);
    const res = bar.querySelector(".spot-res"), btn = bar.querySelector("button");
    const notes = document.createElement("div"); notes.className = "spot-notes"; bar.after(notes);
    ss.forEach(s => { s.tabIndex = 0; s.setAttribute("role", "button");
      const flip = () => { if (spot.classList.contains("checked")) return; s.classList.toggle("picked"); };
      s.addEventListener("click", flip); s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } }); });
    btn.onclick = () => {
      spot.classList.add("checked");
      const risky = ss.filter(s => s.hasAttribute("data-risk")), found = risky.filter(s => s.classList.contains("picked"));
      const wrong = ss.filter(s => !s.hasAttribute("data-risk") && s.classList.contains("picked"));
      ss.forEach(s => { const c = s.hasAttribute("data-risk") ? (s.classList.contains("picked") ? "hit" : "miss") : (s.classList.contains("picked") ? "wrongpick" : ""); if (c) s.classList.add(c); });
      res.textContent = `Found ${found.length} of ${risky.length} risks` + (wrong.length ? ` · ${wrong.length} picked that are fine` : "") + (found.length === risky.length && !wrong.length ? " ✓" : "");
      notes.innerHTML = risky.concat(wrong).map(s => `<p class="${s.hasAttribute("data-risk") ? "r" : "f"}"><b>${s.hasAttribute("data-risk") ? (s.classList.contains("picked") ? "✓ Found" : "Missed") : "Fine"}:</b> ${s.dataset.why}</p>`).join("");
      btn.hidden = true;
    };
    addReset(spot, () => { spot.classList.remove("checked"); ss.forEach(s => s.classList.remove("picked", "hit", "miss", "wrongpick")); res.textContent = ""; notes.innerHTML = ""; btn.hidden = false; });
  });
}
document.addEventListener("DOMContentLoaded", setupSpots);
