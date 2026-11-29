// Data store: published JSON files plus optional local drafts kept in this browser.
const DRAFT_KEY = "skills-handbook.drafts";
const listeners = new Set();
let published = null;
let drafts = readDrafts();

function readDrafts() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeDrafts(value) {
  drafts = value;
  try {
    if (value) localStorage.setItem(DRAFT_KEY, JSON.stringify(value));
    else localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Storage blocked: edits still apply for this visit.
  }
  emit();
}

function emit() {
  for (const fn of listeners) fn(current());
}

export async function load() {
  const get = (path) => fetch(path).then((r) => {
    if (!r.ok) throw new Error(`${path}: ${r.status}`);
    return r.json();
  });
  const [skills, codes, platforms] = await Promise.all([
    get("data/skills.json"), get("data/codes.json"), get("data/platforms.json"),
  ]);
  published = { skills: skills.skills, clips: codes.clips, codes: codes.codes, ...platforms };
  return current();
}

export function current() {
  if (!published) return null;
  return {
    ...published,
    skills: drafts?.skills ?? published.skills,
    codes: drafts?.codes ?? published.codes,
    hasDrafts: Boolean(drafts),
  };
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function saveSkills(skills) {
  const now = current();
  writeDrafts({ skills: structuredClone(skills), codes: drafts?.codes ?? now.codes });
}

export function saveCodes(codes) {
  const now = current();
  writeDrafts({ skills: drafts?.skills ?? now.skills, codes: structuredClone(codes) });
}

export function clearDrafts() {
  writeDrafts(null);
}

export function exportFile(kind) {
  const now = current();
  const body = kind === "skills"
    ? { version: 1, skills: now.skills }
    : { version: 1, clips: now.clips, codes: now.codes };
  const blob = new Blob([JSON.stringify(body, null, 2) + "\n"], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: `${kind}.json` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Accepts a skills.json or codes.json file. Returns which kind was imported.
export function importData(obj) {
  if (Array.isArray(obj?.skills) && obj.skills.every((s) => typeof s?.id === "string")) {
    saveSkills(obj.skills);
    return "skills";
  }
  if (Array.isArray(obj?.codes) && obj.codes.every((c) => typeof c?.code === "string")) {
    saveCodes(obj.codes);
    return "codes";
  }
  throw new Error("ไฟล์นี้ไม่ใช่ skills.json หรือ codes.json");
}

// Keep tabs in sync when drafts change elsewhere.
addEventListener("storage", (e) => {
  if (e.key !== DRAFT_KEY) return;
  drafts = readDrafts();
  emit();
});
