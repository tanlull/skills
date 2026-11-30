import * as store from "./store.js";
import { renderPicker, renderCards, renderMatrix, renderCodes, skillText, codeText, highlight } from "./render.js";
import { renderEditor, initEditor } from "./editor.js";
import { initCopy } from "./copy.js";
import { initFormA11y } from "./forms.js";

const $ = (id) => document.getElementById(id);
const PLATFORM_KEY = "skills-handbook.platform";

const state = {
  query: new URLSearchParams(location.search).get("q") ?? "",
  platform: "claudecode",
  w: "all",
  clip: "",
  tabs: {},
};
try {
  const p = localStorage.getItem(PLATFORM_KEY);
  if (p) state.platform = p;
} catch { /* storage blocked */ }

const terms = () => state.query.toLowerCase().split(/\s+/).filter(Boolean);
const matches = (hay) => {
  const h = hay.toLowerCase();
  return terms().every((t) => h.includes(t));
};

/* ---------- handbook ---------- */
function renderHandbook() {
  const data = store.current();
  if (!data.platforms.some((p) => p.id === state.platform)) state.platform = "claudecode";
  $("nSkills").textContent = data.skills.length;
  $("nCodes").textContent = data.codes.length;
  $("draftBanner").hidden = !data.hasDrafts;
  renderPicker(data, state.platform);
  renderMatrix(data);
  const skills = data.skills.filter((s) => !state.query || matches(skillText(s)));
  renderCards(skills, data, state.platform, state.tabs);
  const rows = data.codes.filter((r) => {
    if (state.w !== "all" && r.w !== state.w) return false;
    if (state.clip && String(r.clip) !== state.clip) return false;
    return !state.query || matches(codeText(r, data.clips.find((c) => c.n === r.clip)));
  });
  renderCodes(rows, data.clips);
  $("resultLine").textContent = state.query ? `พบ ${skills.length} skill และ ${rows.length} prompt code สำหรับ "${state.query}"` : "";
  highlight(terms(), [$("cards"), $("codeRows")]);
}

function renderAll() {
  renderHandbook();
  renderEditor(store.current());
}

/* ---------- views (modern-web-guidance: same-document-transitions) ---------- */
function currentView() {
  return location.hash === "#editor" ? "editor" : "handbook";
}

function showView(animate) {
  const view = currentView();
  const update = () => {
    $("handbook").hidden = view !== "handbook";
    $("editor").hidden = view !== "editor";
    document.querySelectorAll("[data-view-link]").forEach((a) => {
      const active = view === "editor" ? a.dataset.viewLink === "editor" : false;
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = view === "editor" ? "แก้ไขข้อมูล · AI Skills Handbook" : "AI Skills Handbook";
  };
  const focus = () => {
    if (view === "editor") $("editor").focus({ preventScroll: false });
    else if (!location.hash || location.hash === "#top") $("handbook").focus({ preventScroll: true });
    else document.getElementById(location.hash.slice(1))?.scrollIntoView();
  };
  const switching = $(view).hidden;
  if (!animate || !switching || !document.startViewTransition) {
    update();
    if (switching) focus();
    return;
  }
  const t = document.startViewTransition(update);
  t.finished.then(focus);
}

/* ---------- install (modern-web-guidance: install-web-app) ---------- */
function initInstall() {
  const btn = $("install");
  let deferred = null;
  if ("install" in navigator) btn.hidden = false;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });
  addEventListener("appinstalled", () => (btn.hidden = true));
  btn.addEventListener("click", async () => {
    try {
      if ("install" in navigator) await navigator.install(); // must run inside the click handler
      else if (deferred) {
        await deferred.prompt();
        deferred = null;
        btn.hidden = true;
      }
    } catch {
      // The user dismissed the browser's install UI.
    }
  });
}

/* ---------- events ---------- */
function initEvents() {
  const q = $("q");
  q.value = state.query;
  q.addEventListener("input", () => {
    state.query = q.value.trim();
    const url = new URL(location.href);
    if (state.query) url.searchParams.set("q", state.query); else url.searchParams.delete("q");
    history.replaceState(null, "", url);
    if (currentView() !== "handbook") location.hash = "";
    renderHandbook();
  });
  q.addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("skills").scrollIntoView();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest("input, textarea, select, [contenteditable]") || document.querySelector("dialog[open]")) return;
    e.preventDefault();
    q.focus();
  });

  $("clip").addEventListener("change", (e) => { state.clip = e.target.value; renderHandbook(); });

  $("handbook").addEventListener("click", (e) => {
    const pb = e.target.closest("[data-p]");
    if (pb) {
      state.platform = pb.dataset.p;
      try { localStorage.setItem(PLATFORM_KEY, state.platform); } catch { /* blocked */ }
      renderHandbook();
      document.querySelector(`[data-p="${state.platform}"]`)?.focus();
      return;
    }
    const tb = e.target.closest("[data-tab]");
    if (tb) {
      state.tabs[tb.dataset.s] = tb.dataset.tab;
      renderHandbook();
      document.querySelector(`[data-tab="${tb.dataset.tab}"][data-s="${tb.dataset.s}"]`)?.focus();
      return;
    }
    const chip = e.target.closest("button.chip");
    if (chip) {
      state.w = chip.dataset.w;
      document.querySelectorAll("button.chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      renderHandbook();
    }
  });

  addEventListener("hashchange", () => showView(true));
}

/* ---------- boot ---------- */
async function boot() {
  initCopy();
  initFormA11y();
  initInstall();
  try {
    const data = await store.load();
    $("clip").insertAdjacentHTML("beforeend", data.clips.map((c) => `<option value="${c.n}">${c.title} (${c.page})</option>`).join(""));
  } catch (err) {
    $("cards").innerHTML = `<p class="empty">โหลดข้อมูลไม่สำเร็จ (${String(err.message)}) ลองรีเฟรชหน้า หรือเชื่อมต่ออินเทอร์เน็ตแล้วเปิดใหม่</p>`;
    return;
  }
  initEditor();
  initEvents();
  renderAll();
  store.subscribe(renderAll);
  showView(false);
  if (location.hash && location.hash !== "#editor") document.getElementById(location.hash.slice(1))?.scrollIntoView();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => { /* offline support is optional */ });
  }
}

boot();
