// Shared Supabase client for the player page and the coordinator page.
// db is null when config.js is empty or the Supabase library failed to load.
const db = SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Players sign in anonymously so the database can tell whose answers are whose.
async function ensurePlayerAuth() {
  const { data } = await db.auth.getSession();
  if (data.session) return data.session.user;
  const { data: d, error } = await db.auth.signInAnonymously();
  if (error) throw error;
  return d.user;
}

// Supabase returns at most 1000 rows per request; page through bigger tables.
async function fetchAll(query) {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await query().range(from, from + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}

function toCSV(rows) {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const cell = v => {
    const s = v == null ? "" : String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map(r => cols.map(c => cell(r[c])).join(","))].join("\r\n");
}

function downloadCSV(name, rows) {
  // BOM so Excel opens UTF-8 (curly quotes, en dashes) correctly.
  const blob = new Blob(["\ufeff" + toCSV(rows)], { type: "text/csv;charset=utf-8" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
  a.click();
  URL.revokeObjectURL(a.href);
}
