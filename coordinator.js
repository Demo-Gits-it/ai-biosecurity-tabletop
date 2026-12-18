const $ = id => document.getElementById(id);
const el = (tag, props = {}, kids = []) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const fmt = t => (t ? new Date(t).toLocaleString() : "");
const POLL_MS = 3000;
const ALL_CASES = [CASE1, CASE2, CASE3, CASE4];

let session = null;   // the session being viewed
let snapshot = { people: [], answers: [], items: [], votes: [] };
let timer = null;

// Criterion id -> title, per case number (1–4), for readable exports.
const critTitle = (caseNo, id) => ALL_CASES[caseNo - 1]?.criteria.find(c => c.id === id)?.title ?? id;

function show(id) { ["login", "dash"].forEach(x => ($(x).hidden = x !== id)); }

async function init() {
  if (!db) { $("no-db").hidden = false; return; }
  const { data } = await db.auth.getSession();
  const u = data.session?.user;
  if (u && !u.is_anonymous) await afterLogin(u); else show("login");
}

$("login").onsubmit = async e => {
  e.preventDefault();
  $("login-error").textContent = "Signing in…";
  const { data, error } = await db.auth.signInWithPassword({ email: $("c-email").value.trim(), password: $("c-pass").value });
  if (error) { $("login-error").textContent = error.message; return; }
  $("login-error").textContent = "";
  await afterLogin(data.user);
};

async function afterLogin(user) {
  const { data, error } = await db.from("coordinators").select("user_id").eq("user_id", user.id).maybeSingle();
  if (error || !data) {
    await db.auth.signOut();
    show("login");
    $("login-error").textContent = "This account is not an approved coordinator. Ask an existing coordinator to add you.";
    return;
  }
  $("me").textContent = user.email;
  show("dash");
  loadSessions();
}

$("logout").onclick = async () => { clearInterval(timer); await db.auth.signOut(); location.reload(); };

async function loadSessions() {
  const { data, error } = await db.from("sessions").select("*").order("created_at", { ascending: false }).limit(50);
  if (error) { $("dash-error").textContent = error.message; return; }
  $("sessions").replaceChildren(...data.map(s => {
    const open = el("button", { type: "button", className: "secondary", textContent: "Open" });
    open.onclick = () => openSession(s);
    return el("tr", {}, [el("td", { className: "mono", textContent: s.code }), el("td", { textContent: fmt(s.created_at) }), el("td", { textContent: s.status }), el("td", {}, [open])]);
  }));
}

$("new-session").onclick = async () => {
  const { data, error } = await db.from("sessions").insert({}).select().single();
  if (error) { $("dash-error").textContent = error.message; return; }
  await loadSessions();
  openSession(data);
};

function openSession(s) {
  session = s;
  clearInterval(timer);
  $("sess").hidden = false;
  $("s-code").textContent = s.code;
  refresh();
  timer = setInterval(refresh, POLL_MS);
  $("sess").scrollIntoView({ behavior: "smooth" });
}

async function refresh() {
  if (!session) return;
  try {
    const id = session.id;
    const { data: s, error } = await db.from("sessions").select("*").eq("id", id).single();
    if (error) throw error;
    session = s;
    const people = await fetchAll(() => db.from("participants").select("*").eq("session_id", id).order("joined_at"));
    const ids = people.map(p => p.id);
    const answers = ids.length ? await fetchAll(() => db.from("answers").select("*").in("participant_id", ids).order("id")) : [];
    const items = (await db.from("case4_items").select("*").eq("session_id", id)).data ?? [];
    const votes = await fetchAll(() => db.from("case4_votes").select("*").eq("session_id", id).order("id"));
    snapshot = { people, answers, items, votes };
    render();
    if ($("s-error").textContent.startsWith("Connection problem")) $("s-error").textContent = "";
  } catch (e) {
    $("s-error").textContent = "Connection problem, retrying… " + e.message;
  }
}

function render() {
  const { people, answers, items, votes } = snapshot;
  const finished = people.filter(p => p.finished_at).length;
  $("s-status").textContent = { open: "Cases 1–3 in progress", case4: "Case 4 voting", closed: "Finished" }[session.status];
  $("s-counts").textContent = `${people.length} joined, ${finished} finished Cases 1–3`;
  $("open4").hidden = session.status !== "open";

  $("people").replaceChildren(...people.map(p => {
    const done = new Set(answers.filter(a => a.participant_id === p.id).map(a => a.case_no)).size;
    return el("tr", {}, [el("td", { textContent: p.name }), el("td", { textContent: p.country }), el("td", { textContent: `${done} / 3` }), el("td", { textContent: p.finished_at ? "Yes" : "" })]);
  }));

  $("vote-area").hidden = session.status === "open";
  if (session.status === "open") return;

  $("case4-note").textContent = CASE4.placeholder ? "Case 4 is using placeholder content until the international case document is added." : "";
  const name = Object.fromEntries(people.map(p => [p.id, p.name]));
  const byId = Object.fromEntries(items.map(i => [i.criterion, i]));
  $("tallies").replaceChildren(...CASE4.criteria.map(c => {
    const it = byId[c.id];
    if (!it) return el("div", { className: "concept" }, [el("h4", { textContent: c.title }), el("p", { className: "tile-note", textContent: "Not opened." })]);
    const allowed = it.options ?? CASE4.data.options[c.id].map(o => o.t);
    const rv = votes.filter(v => v.criterion === c.id && v.round === it.round);
    const counts = allowed.map(t => [t, rv.filter(v => v.answer === t).length]).sort((a, b) => b[1] - a[1]);
    const head = it.final_answer != null
      ? `Decided: ${it.final_answer} (${it.final_points} / 2)`
      : `Round ${it.round}${it.options ? " (revote)" : ""}: ${rv.length} of ${people.length} voted`;
    const shownVotes = it.final_answer != null ? votes.filter(v => v.criterion === c.id) : rv;
    return el("div", { className: "concept" + (it.final_answer != null ? " decided" : "") }, [
      el("h4", { textContent: c.title }),
      el("p", { className: "tile-note", textContent: head }),
      el("ul", { className: "tally" }, counts.map(([t, n]) => el("li", {}, [el("strong", { textContent: n + " " }), t]))),
      el("details", {}, [
        el("summary", { textContent: `Reasons (${shownVotes.length})` }),
        el("ul", { className: "reasons" }, shownVotes.map(v => el("li", { textContent: `${name[v.participant_id] ?? "?"} (round ${v.round}): ${v.answer}. Reason: ${v.reason}` }))),
      ]),
    ]);
  }));

  $("close-round").hidden = session.status !== "case4";
  const decided = items.filter(i => i.final_answer != null);
  if (session.status === "closed" && decided.length) {
    const total = decided.reduce((a, i) => a + (i.final_points ?? 0), 0);
    $("session-score").textContent = `Session score for Case 4: ${total} / 12 · ${CASE4.bands.find(([m]) => total >= m)[1]}`;
  } else {
    $("session-score").textContent = "";
  }
}

$("open4").onclick = async () => {
  const left = snapshot.people.filter(p => !p.finished_at).length;
  if (left && !confirm(`${left} participant(s) have not finished Cases 1–3. Open Case 4 anyway? They will move to Case 4 after they finish.`)) return;
  const rows = CASE4.criteria.map(c => ({ session_id: session.id, criterion: c.id }));
  const { error } = await db.from("case4_items").upsert(rows, { onConflict: "session_id,criterion", ignoreDuplicates: true });
  if (error) { $("s-error").textContent = error.message; return; }
  const { error: e2 } = await db.from("sessions").update({ status: "case4" }).eq("id", session.id);
  if (e2) { $("s-error").textContent = e2.message; return; }
  refresh();
};

// Decide each open criterion by most votes; a tie starts a revote between the tied options.
$("close-round").onclick = async () => {
  if (!confirm("Close this voting round? Votes not yet submitted will not count.")) return;
  await refresh();
  const { items, votes } = snapshot;
  const empty = [];
  for (const it of items.filter(i => i.final_answer == null)) {
    const rv = votes.filter(v => v.criterion === it.criterion && v.round === it.round);
    if (!rv.length) { empty.push(critTitle(4, it.criterion)); continue; }
    const counts = {};
    rv.forEach(v => (counts[v.answer] = (counts[v.answer] || 0) + 1));
    const max = Math.max(...Object.values(counts));
    const top = Object.keys(counts).filter(t => counts[t] === max);
    const change = top.length > 1
      ? { round: it.round + 1, options: top }
      : { final_answer: top[0], final_points: CASE4.data.options[it.criterion].find(o => o.t === top[0])?.p ?? 0 };
    const { error } = await db.from("case4_items").update(change).eq("session_id", session.id).eq("criterion", it.criterion);
    if (error) { $("s-error").textContent = error.message; return; }
  }
  const { data: after } = await db.from("case4_items").select("final_answer").eq("session_id", session.id);
  if (after?.length && after.every(i => i.final_answer != null)) {
    await db.from("sessions").update({ status: "closed" }).eq("id", session.id);
  }
  await refresh();
  // After refresh, which clears s-error on success.
  if (empty.length) $("s-error").textContent = "No votes yet for: " + empty.join(", ") + ". Those stay open.";
  loadSessions();
};

// ───────── Exports ─────────

const personCols = p => ({ name: p.name, email: p.email, country: p.country });

$("dl-people").onclick = () => downloadCSV(`session-${session.code}-participants.csv`,
  snapshot.people.map(p => ({ ...personCols(p), joined_at: p.joined_at, finished_cases_1_3_at: p.finished_at ?? "" })));

$("dl-answers").onclick = () => {
  const who = Object.fromEntries(snapshot.people.map(p => [p.id, p]));
  downloadCSV(`session-${session.code}-answers.csv`, snapshot.answers.map(a => ({
    ...personCols(who[a.participant_id] ?? {}), case_no: a.case_no, criterion: critTitle(a.case_no, a.criterion),
    answer: a.answer, points: a.points, hint_used: a.hint_used, saved_at: a.created_at,
  })));
};

$("dl-votes").onclick = () => {
  const who = Object.fromEntries(snapshot.people.map(p => [p.id, p]));
  downloadCSV(`session-${session.code}-case4-votes.csv`, snapshot.votes.map(v => ({
    ...personCols(who[v.participant_id] ?? {}), criterion: critTitle(4, v.criterion), round: v.round,
    answer: v.answer, points: v.points, reason: v.reason, voted_at: v.created_at,
  })));
};

$("dl-results").onclick = () => downloadCSV(`session-${session.code}-case4-results.csv`, snapshot.items.map(i => ({
  criterion: critTitle(4, i.criterion), rounds: i.round, session_answer: i.final_answer ?? "", points: i.final_points ?? "",
})));

$("dl-solo-players").onclick = async () => {
  try {
    const rows = await fetchAll(() => db.from("solo_players").select("*").order("started_at"));
    downloadCSV("solo-players.csv", rows.map(p => ({ player_id: p.id, ...personCols(p), started_at: p.started_at })));
  } catch (e) { $("dash-error").textContent = e.message; }
};

$("dl-solo-answers").onclick = async () => {
  try {
    const players = await fetchAll(() => db.from("solo_players").select("*"));
    const who = Object.fromEntries(players.map(p => [p.id, p]));
    const rows = await fetchAll(() => db.from("solo_answers").select("*").order("id"));
    downloadCSV("solo-answers.csv", rows.map(a => ({
      player_id: a.player_id, ...personCols(who[a.player_id] ?? {}), case_no: a.case_no,
      criterion: critTitle(a.case_no, a.criterion), answer: a.answer, points: a.points,
      hint_used: a.hint_used, reason: a.reason ?? "", saved_at: a.created_at,
    })));
  } catch (e) { $("dash-error").textContent = e.message; }
};

init();
