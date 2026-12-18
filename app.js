const $ = id => document.getElementById(id);
const dialog = $("register");

// Country cases in play order; Case 4 (CASE4) is the shared international case and comes last.
const MODULE = [CASE1, CASE2, CASE3];
const CASE4_IDX = MODULE.length;
const TOTAL_CASES = MODULE.length + 1;
const POLL_MS = 3000;

const BULB = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>';

const X_ICON = '<svg width="16" height="16" aria-hidden="true"><use href="#i-x"/></svg>';
// Short labels for the progress steps, in play order.
const STEP_NAMES = ["Four scenarios", "LANTERN", "Meridian", "International"];
const RING = 2 * Math.PI * 86; // circumference of the score ring (r = 86 in index.html)

const el = (tag, props = {}, kids = []) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
// A horizontal bar showing a fraction (0–1); cls "p1" draws it amber.
const meter = (frac, cls = "") => {
  const bar = el("i", { className: cls });
  bar.style.width = Math.round(frac * 100) + "%";
  const m = el("span", { className: "meter" }, [bar]);
  m.setAttribute("aria-hidden", "true");
  return m;
};

function renderSteps(active) {
  $("steps").replaceChildren(...STEP_NAMES.map((name, i) => {
    const li = el("li", { className: i < active ? "done" : i === active ? "now" : "" }, [
      el("span", { className: "n", textContent: i + 1 }), el("span", { className: "step-name", textContent: name })]);
    if (i === active) li.setAttribute("aria-current", "step");
    return li;
  }));
}
const fill = (id, items) => $(id).replaceChildren(...items.map(t => el("li", { textContent: t })));

// Shuffled so the order doesn't reveal which item is the right one.
function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let player = null;         // { mode: "session"|"solo", code, name, email, country, pid, sessionId }
let caseIdx = 0;
const scores = [];         // total per case
const results = [];        // per case: [{ title, pts }]
const answers = {};        // criterion id -> chosen option { t, p }
const hinted = new Set();  // criteria whose hint was opened
let pollTimer = null;
let case4Done = false;
const tiles4 = new Map();  // Case 4 (session): criterion id -> tile state signature
const rounds4 = new Map(); // Case 4 (session): criterion id -> current round

const isCase4 = () => caseIdx === CASE4_IDX;
const inSession = () => player.mode === "session";
const current = () => (isCase4() ? CASE4 : MODULE[caseIdx]);
const data = () => (isCase4() ? CASE4.data : current().countries[player.country]);
const caseName = i => (i === CASE4_IDX ? CASE4.name : MODULE[i].name);
const reasonOf = id => ($("reason-" + id)?.value || "").trim();
const stronger = c => "Stronger answer: " + data().options[c.id].find(o => o.p === 2).t;

function stopPolling() { clearInterval(pollTimer); pollTimer = null; }

// Rubric: 2 points capped to 1 if the hint was used ("identified after prompting").
function points(id) {
  const p = answers[id].p;
  return hinted.has(id) && p === 2 ? 1 : p;
}

// One decision tile. withHint: light-bulb hint (Cases 1–3). withReason: required "why" box (Case 4).
function makeTile(c, list, { withHint = false, withReason = false, note = "" } = {}) {
  const head = el("div", { className: "concept-head" }, [el("h4", { textContent: c.title })]);
  const tile = el("div", { className: "concept", id: "concept-" + c.id }, [head]);
  if (note) tile.append(el("p", { className: "tile-note", textContent: note }));

  const select = el("select", { id: "sel-" + c.id }, [
    el("option", { value: "", textContent: "Select an answer", selected: true, disabled: true }),
    ...list.map((o, i) => el("option", { value: i, textContent: o.t })),
  ]);
  select.setAttribute("aria-label", c.title);

  const text = el("span");
  const x = el("button", { type: "button", className: "x icon-btn", innerHTML: X_ICON });
  x.setAttribute("aria-label", "Remove answer for " + c.title);
  const chosen = el("div", { className: "chosen", hidden: true }, [text, x]);
  tile.append(select, chosen);

  let reasonWrap = null;
  if (withReason) {
    const box = el("textarea", { id: "reason-" + c.id, className: "reason", rows: 3, placeholder: "Explain your thinking in a sentence or two." });
    box.oninput = () => ($("submit-msg").textContent = "");
    reasonWrap = el("div", { className: "reason-wrap", hidden: true }, [
      el("label", { htmlFor: box.id, textContent: "Why did you choose this option? (required)" }), box,
    ]);
    tile.append(reasonWrap);
  }

  if (withHint) {
    const hint = el("div", { className: "hint", hidden: true, id: "hint-" + c.id }, [
      el("p", { textContent: c.hint }),
      el("p", { className: "hint-note", textContent: "Using a hint caps this item at 1 point." }),
    ]);
    const bulb = el("button", { type: "button", className: "bulb icon-btn", title: "Hint", innerHTML: BULB });
    bulb.setAttribute("aria-label", "Hint for " + c.title);
    bulb.setAttribute("aria-controls", hint.id);
    bulb.setAttribute("aria-expanded", "false");
    bulb.onclick = () => {
      hint.hidden = !hint.hidden;
      bulb.setAttribute("aria-expanded", String(!hint.hidden));
      hinted.add(c.id);
    };
    head.append(bulb);
    tile.append(hint);
  }

  select.onchange = () => {
    answers[c.id] = list[select.value];
    text.textContent = answers[c.id].t;
    chosen.hidden = false; select.hidden = true; tile.classList.add("answered");
    $("submit-msg").textContent = "";
    if (reasonWrap) { reasonWrap.hidden = false; reasonWrap.querySelector("textarea").focus(); }
  };
  x.onclick = () => {
    delete answers[c.id];
    select.selectedIndex = 0;
    chosen.hidden = true; select.hidden = false; tile.classList.remove("answered");
    if (reasonWrap) reasonWrap.hidden = true;
    select.focus();
  };
  return tile;
}

function infoTile(c, lines, cls = "") {
  return el("div", { className: ("concept " + cls).trim(), id: "concept-" + c.id }, [
    el("div", { className: "concept-head" }, [el("h4", { textContent: c.title })]),
    ...lines.filter(Boolean).map(t => el("p", { className: "tile-note", textContent: t })),
  ]);
}

function buildCriteria() {
  const opts = data().options;
  const case4 = isCase4();
  $("concepts").replaceChildren(...current().criteria.map(c =>
    makeTile(c, shuffled(opts[c.id]), { withHint: !case4, withReason: case4 })));
}

function showInjects(list) {
  $("injects-panel").hidden = !list;
  if (!list) return;
  let shown = 1;
  const render = () => {
    $("injects").replaceChildren(...list.slice(0, shown).map(j =>
      el("li", {}, [el("span", { className: "t", textContent: j.time }), el("div", {}, [j.info, el("span", { className: "tests", textContent: "Tests: " + j.tests })])])));
    $("next-inject").hidden = shown >= list.length;
    $("next-inject").textContent = `Reveal ${list[shown]?.time ?? ""} inject`;
  };
  $("next-inject").onclick = () => { shown++; render(); };
  render();
}

function loadCase(i) {
  stopPolling();
  caseIdx = i;
  const c = current(), d = data();
  $("greeting").textContent = [
    `Welcome, ${player.name}`,
    `On to Case 2, ${player.name}: the stakes are rising`,
    `Case 3, ${player.name}: a national strategic incident`,
    `The international case, ${player.name}`,
  ][i] ?? `Case ${i + 1}, ${player.name}`;
  $("case-step").textContent = `Case ${i + 1} of ${TOTAL_CASES} · ${c.name}`;
  $("placeholder-note").hidden = !(isCase4() && CASE4.placeholder);
  $("case-title").textContent = d.title;
  $("case-id").textContent = isCase4() ? "Case 4 · International" : `Case ${d.code} · ${player.country}`;
  renderSteps(i);
  $("story-panel").hidden = !c.story;
  if (c.story) $("story").replaceChildren(...c.story.split("\n\n").map(t => el("p", { textContent: t })));
  $("scenario").textContent = d.scenario;
  fill("know", d.know);
  showInjects(d.injects);
  fill("questions", d.questions);
  fill("frameworks", shuffled(d.frameworks.map(f => f.name)));
  for (const k in answers) delete answers[k];
  hinted.clear();

  const voting = isCase4() && inSession();
  $("decision-title").textContent = voting ? "Your vote" : "Your decision";
  $("vote-intro").hidden = !isCase4();
  $("vote-intro").textContent = voting
    ? "Discuss with the room, then choose an option for each criterion and explain why. The session’s answer is the option with the most votes; a tie means a revote between the tied options."
    : "Choose an option for each criterion and explain why. Your reasons are saved with your answers.";
  $("score-label").textContent = (voting ? "Session score" : "Your score") + `, Case ${i + 1}`;
  $("score-panel").hidden = true;
  $("brief-panel").hidden = true;
  $("brief").textContent = d.brief;
  $("submit").hidden = false;
  $("submit").disabled = false;
  $("submit").textContent = voting ? "Submit votes" : "Submit";
  $("submit-msg").textContent = "";
  $("vote-status").textContent = "";
  $("save-msg").textContent = "";
  $("next").disabled = false;
  $("next").textContent = i + 1 < TOTAL_CASES ? "Next case" : "See final summary";
  $("summary").hidden = true;
  $("waiting").hidden = true;
  $("exercise").hidden = false;

  if (voting) {
    case4Done = false;
    tiles4.clear(); rounds4.clear();
    $("concepts").replaceChildren();
    pollTimer = setInterval(pollCase4, POLL_MS);
    pollCase4();
  } else {
    buildCriteria();
  }
  window.scrollTo(0, 0);
}

// Shows per-tile results, the score table and the model brief. list: [{ c, pts, notes }]
function renderScore(list) {
  let total = 0;
  const rows = list.map(({ c, pts, notes }) => {
    total += pts;
    $("concept-" + c.id).append(el("div", { className: "result p" + pts }, [
      el("p", { className: "result-score", textContent: `${pts} / 2 · ${c.rubric[pts]}` }),
      ...notes.map(t => el("p", { textContent: t })),
    ]));
    return el("li", {}, [
      el("span", { textContent: c.title }), meter(pts / 2, "p" + pts), el("span", { className: "pts", textContent: pts }),
    ]);
  });

  scores[caseIdx] = total;
  results[caseIdx] = list.map(x => ({ title: x.c.title, pts: x.pts }));
  const bands = current().bands;
  $("score-rows").replaceChildren(...rows);
  $("score-total").textContent = total;
  $("score-ring").setAttribute("stroke-dasharray", `${(total / 12) * RING} ${RING}`);
  $("score-band").textContent = bands.find(([min]) => total >= min)[1];
  $("score-scale").textContent = "Interpretation: " + bands
    .map(([min, label], i, a) => `${min}–${i ? a[i - 1][0] - 1 : 12} ${label.toLowerCase()}`).join("; ") +
    ". Scores are exercise diagnostics, not a ranking of country performance.";

  $("submit").disabled = true;
  document.querySelectorAll("#concepts select, #concepts .x, #concepts .bulb, #concepts textarea").forEach(n => (n.disabled = true));
  $("score-panel").hidden = false;
  $("brief-panel").hidden = false;
  $("score-panel").scrollIntoView({ behavior: "smooth" });
}

// Saves one case's answers. Next stays disabled until the save succeeds, so nothing is lost silently.
async function persist(rows) {
  const msg = $("save-msg");
  if (!db) { msg.textContent = "Not connected to a database: these answers are not being saved."; return; }
  $("next").disabled = true;
  msg.textContent = "Saving your answers…";
  try {
    const case_no = caseIdx + 1;
    const [table, key] = inSession() ? ["answers", "participant_id"] : ["solo_answers", "player_id"];
    const payload = rows.map(r => {
      const o = { [key]: player.pid, case_no, criterion: r.criterion, answer: r.answer, points: r.points, hint_used: r.hint_used };
      if (!inSession()) o.reason = r.reason;
      return o;
    });
    const { error } = await db.from(table).upsert(payload, { onConflict: `${key},case_no,criterion` });
    if (error) throw error;
    msg.textContent = "Your answers have been saved.";
    $("next").disabled = false;
  } catch (e) {
    const retry = el("button", { type: "button", className: "secondary", textContent: "Try again" });
    retry.onclick = () => persist(rows);
    msg.replaceChildren(`Couldn't save your answers (${e.message}). `, retry);
  }
}

function checkFilled(crit, needReason) {
  const missing = crit.filter(c => !answers[c.id]).map(c => c.title);
  if (missing.length) return "Still to answer: " + missing.join(", ") + ".";
  const noReason = needReason ? crit.filter(c => reasonOf(c.id).length < 3).map(c => c.title) : [];
  if (noReason.length) return "Please explain your choice for: " + noReason.join(", ") + ".";
  return "";
}

// Cases 1–3, and Case 4 when playing alone.
function submitIndividual() {
  const crit = current().criteria;
  const problem = checkFilled(crit, isCase4());
  if (problem) { $("submit-msg").textContent = problem; return; }

  renderScore(crit.map(c => {
    const pts = points(c.id), notes = [];
    if (hinted.has(c.id) && answers[c.id].p === 2) notes.push("Correct answer; capped at 1 point because the hint was used.");
    else if (pts < 2) notes.push(stronger(c));
    if (isCase4()) notes.unshift("Your reason: " + reasonOf(c.id));
    return { c, pts, notes };
  }));
  persist(crit.map(c => ({
    criterion: c.id, answer: answers[c.id].t, points: points(c.id),
    hint_used: hinted.has(c.id), reason: isCase4() ? reasonOf(c.id) : null,
  })));
}

// ───────── Session play: waiting room and Case 4 voting ─────────

async function sessionState() {
  const { data: s, error } = await db.rpc("session_state", { p_participant: player.pid });
  if (error) throw error;
  return s;
}

async function enterWaitingRoom() {
  stopPolling();
  $("greeting").textContent = `Well done, ${player.name}: please wait for the room`;
  renderSteps(CASE4_IDX);
  $("exercise").hidden = true;
  $("waiting").hidden = false;
  window.scrollTo(0, 0);
  try {
    const { error } = await db.from("participants").update({ finished_at: new Date().toISOString() }).eq("id", player.pid);
    if (error) throw error;
  } catch (e) {
    $("wait-error").textContent = `Couldn't record that you finished (${e.message}).`;
  }
  const tick = async () => {
    try {
      const s = await sessionState();
      $("wait-finished").textContent = s.finished;
      $("wait-total").textContent = s.total;
      $("wait-error").textContent = "";
      if (s.status !== "open" && !$("waiting").hidden) loadCase(CASE4_IDX);
    } catch (e) {
      $("wait-error").textContent = `Connection problem, retrying… (${e.message})`;
    }
  };
  pollTimer = setInterval(tick, POLL_MS);
  tick();
}

async function pollCase4() {
  if (case4Done) return;
  let s;
  try { s = await sessionState(); } catch (e) {
    $("vote-status").textContent = `Connection problem, retrying… (${e.message})`;
    return;
  }
  if (case4Done) return;
  const items = Object.fromEntries(s.items.map(it => [it.criterion, it]));
  const mine = s.my_votes;
  const crit = CASE4.criteria;
  if (crit.every(c => items[c.id]?.final_answer != null)) return showCase4Results(items, mine);

  let open = 0;
  for (const c of crit) {
    const it = items[c.id];
    let sig, build;
    if (!it) {
      sig = "none";
      build = () => infoTile(c, ["Voting has not opened for this criterion yet."]);
    } else if (it.final_answer != null) {
      sig = "final";
      build = () => infoTile(c, ["Decided. Session answer: " + it.final_answer], "decided");
    } else if (mine.some(v => v.criterion === c.id && v.round === it.round)) {
      sig = "voted" + it.round;
      build = () => infoTile(c, [`Your vote is in${it.round > 1 ? ` for revote round ${it.round}` : ""}. Waiting for the coordinator to close voting.`], "voted");
    } else {
      open++;
      sig = "vote" + it.round;
      rounds4.set(c.id, it.round);
      const all = CASE4.data.options[c.id];
      const list = it.options ? all.filter(o => it.options.includes(o.t)) : shuffled(all);
      build = () => {
        delete answers[c.id];
        return makeTile(c, list, { withReason: true, note: it.round > 1 ? `Tie in the last round: revote between these ${list.length} options.` : "" });
      };
    }
    if (tiles4.get(c.id) !== sig) {
      tiles4.set(c.id, sig);
      const node = build(), old = $("concept-" + c.id);
      if (old) old.replaceWith(node); else $("concepts").append(node);
    }
  }
  $("submit").hidden = open === 0;
  $("vote-status").textContent = open ? "" : "All your votes are in. Waiting for the coordinator to close voting…";
}

async function submitVotes() {
  const open = CASE4.criteria.filter(c => tiles4.get(c.id)?.startsWith("vote"));
  const problem = checkFilled(open, true);
  if (problem) { $("submit-msg").textContent = problem; return; }
  $("submit").disabled = true;
  $("submit-msg").textContent = "";
  const rows = open.map(c => ({
    session_id: player.sessionId, participant_id: player.pid, criterion: c.id, round: rounds4.get(c.id),
    answer: answers[c.id].t, points: answers[c.id].p, reason: reasonOf(c.id),
  }));
  const { error } = await db.from("case4_votes").insert(rows);
  $("submit").disabled = false;
  if (error) {
    $("submit-msg").textContent = `Couldn't record your votes (${error.message}). A round may have just closed; the page has refreshed, so check and submit again.`;
  }
  pollCase4();
}

function showCase4Results(items, mine) {
  case4Done = true;
  stopPolling();
  $("submit").hidden = true;
  $("vote-status").textContent = "";
  $("concepts").replaceChildren(...CASE4.criteria.map(c => {
    const my = mine.filter(v => v.criterion === c.id).sort((a, b) => b.round - a.round)[0];
    return infoTile(c, ["Session answer: " + items[c.id].final_answer, my && "Your vote: " + my.answer]);
  }));
  renderScore(CASE4.criteria.map(c => {
    const pts = items[c.id].final_points ?? 0;
    return { c, pts, notes: pts < 2 ? [stronger(c)] : [] };
  }));
  $("save-msg").textContent = "Your votes and reasons were saved as you submitted them.";
}

// ───────── Summary ─────────

// Thresholds match the rubric bands scaled to the whole exercise (10/12, 7/12, 4/12).
const SUMMARY_MESSAGES = [
  [10 / 12, n => `Outstanding work, ${n}`,
    "Your decisions were safe, lawful and proportionate. You kept AI output in its place as a signal, named the right authorities and documented your reasoning. That is the standard this exercise is looking for."],
  [7 / 12, n => `Solid work, ${n}`,
    "Your response was workable, with some material gaps. You got the fundamentals right; the areas below are where a sharper answer would have changed the outcome."],
  [4 / 12, n => `Good effort, ${n}, with room to grow`,
    "Parts of your response held together, but key boundaries or hand-offs slipped. Look at the areas below, compare your choices with each case’s model decision brief, and try again."],
  [0, n => `Oops, ${n}, this one got away from you`,
    "Several decisions were unsafe or legally confused. That is exactly what a tabletop exercise is for: better to find the gaps here than in a real incident. Work through the areas below, read each model decision brief, and give it another go."],
];

function showSummary() {
  stopPolling();
  const total = scores.reduce((a, b) => a + b, 0), max = TOTAL_CASES * 12;
  const [, head, msg] = SUMMARY_MESSAGES.find(([min]) => total / max >= min);
  $("greeting").textContent = "Exercise complete";
  renderSteps(TOTAL_CASES);
  $("summary-head").textContent = head(player.name);
  $("summary-msg").textContent = msg;
  $("summary-rows").replaceChildren(...scores.map((s, i) => el("li", {}, [
    el("p", { className: "row" }, [
      el("span", { textContent: `Case ${i + 1} · ${caseName(i)}${i === CASE4_IDX && inSession() ? " (session answer)" : ""}` }),
      el("span", { className: "score-fig", textContent: `${s} / 12` })]),
    meter(s / 12, s >= 7 ? "" : "p1"),
  ])));
  $("summary-total").textContent = `${total} / ${max}`;

  // Name the weakest criteria (0 points first, otherwise 1 point) so feedback is specific.
  const all = results.flatMap((r, i) => r.map(x => ({ ...x, cas: i + 1 })));
  const low = Math.min(...all.map(x => x.pts));
  const weak = low < 2 ? all.filter(x => x.pts === low) : [];
  const items = weak.slice(0, 5).map(x => el("li", { textContent: `Case ${x.cas}: ${x.title} (${x.pts} / 2)` }));
  if (weak.length > 5) items.push(el("li", { textContent: `…and ${weak.length - 5} more; see each case’s model decision brief.` }));
  $("revisit-wrap").hidden = !weak.length;
  $("revisit").replaceChildren(...items);

  $("exercise").hidden = true;
  $("waiting").hidden = true;
  $("summary").hidden = false;
  window.scrollTo(0, 0);
}

// ───────── Wiring ─────────

$("start").onclick = () => dialog.showModal();
$("close").onclick = () => dialog.close(); // Esc also closes (native dialog)

const form = $("form");
const syncMode = () => ($("code-row").hidden = form.mode.value !== "session");
form.querySelectorAll('input[name="mode"]').forEach(r => (r.onchange = syncMode));
syncMode();

form.onsubmit = async e => {
  e.preventDefault();
  const f = form;
  const p = {
    mode: f.mode.value, code: f.code.value.trim().toUpperCase(),
    name: f.name.value.trim(), email: f.email.value.trim(), country: f.country.value,
  };
  const bad = [];
  if (p.mode === "session" && !p.code) bad.push(f.code);
  if (!p.name) bad.push(f.name);
  if (!f.email.validity.valid || !p.email) bad.push(f.email);
  if (!p.country || !CASE1.countries[p.country]) bad.push(f.country);
  if (!f.consent.checked) bad.push(f.consent);
  [f.code, f.name, f.email, f.country, f.consent].forEach(n => n.setAttribute("aria-invalid", bad.includes(n)));
  if (bad.length) {
    $("error").textContent = "Please fill in every field" + (p.mode === "session" ? ", including the session code," : "") + " and tick the consent box.";
    return bad[0].focus();
  }
  if (p.mode === "session" && !db) {
    $("error").textContent = "Sessions need a database connection, which isn’t set up on this site yet. Choose “Play alone”, or ask your coordinator.";
    return;
  }

  $("begin").disabled = true;
  $("error").textContent = db ? "Connecting…" : "";
  try {
    if (db) {
      await ensurePlayerAuth();
      if (p.mode === "session") {
        const { data: pid, error } = await db.rpc("join_session", {
          p_code: p.code, p_name: p.name, p_email: p.email, p_country: p.country, p_consent: true,
        });
        if (error) throw error;
        const { data: row, error: e2 } = await db.from("participants").select("session_id").eq("id", pid).single();
        if (e2) throw e2;
        p.pid = pid;
        p.sessionId = row.session_id;
      } else {
        const { data: row, error } = await db.from("solo_players")
          .insert({ name: p.name, email: p.email, country: p.country, consent: true }).select("id").single();
        if (error) throw error;
        p.pid = row.id;
      }
    }
  } catch (err) {
    $("error").textContent = "Couldn’t start: " + err.message;
    $("begin").disabled = false;
    return;
  }
  $("begin").disabled = false;
  $("error").textContent = "";

  player = p;
  scores.length = 0;
  results.length = 0;
  $("where").textContent = p.country;
  $("mode-line").textContent = p.mode === "session" ? `· Session ${p.code}` : "· Playing alone";
  dialog.close();
  $("landing").hidden = true;
  $("ready").hidden = false;
  loadCase(0);
};

$("submit").onclick = () => (isCase4() && inSession() ? submitVotes() : submitIndividual());

$("next").onclick = () => {
  if (caseIdx + 1 < CASE4_IDX) return loadCase(caseIdx + 1);
  if (caseIdx + 1 === CASE4_IDX) return inSession() ? enterWaitingRoom() : loadCase(CASE4_IDX);
  showSummary();
};

$("home").onclick = () => {
  stopPolling();
  $("ready").hidden = true;
  $("summary").hidden = true;
  $("landing").hidden = false;
  window.scrollTo(0, 0);
};
