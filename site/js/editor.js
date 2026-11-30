// Editor view: add, edit and delete skills and prompt codes; export / import JSON.
import * as store from "./store.js";
import { esc } from "./render.js";
import { resyncForm } from "./forms.js";

const $ = (id) => document.getElementById(id);
let editingSkill = null; // index in list, or -1 for new
let editingCode = null;

function status(msg) {
  $("editorStatus").textContent = msg;
}

/* ---------- lists ---------- */
export function renderEditor(data) {
  $("edSkillRows").innerHTML = data.skills.map((s, i) => `<tr>
    <td class="mono">${esc(s.id)}</td>
    <td class="mono">${esc(s.file || "–")}</td>
    <td>${s.needsCode ? "ใช่" : "ไม่"}</td>
    <td>${s.ba?.custom ? "แบบพิเศษ" : `${s.ba?.pairs?.length || 0} คู่`}</td>
    <td><span class="row-acts"><button type="button" class="btn ghost small" data-edit-skill="${i}" aria-label="แก้ไข ${esc(s.id)}">แก้ไข</button><button type="button" class="btn danger-ghost small" data-del-skill="${i}" aria-label="ลบ ${esc(s.id)}">ลบ</button></span></td>
  </tr>`).join("");
  $("edCodeRows").innerHTML = data.codes.map((c, i) => {
    const clip = data.clips.find((x) => x.n === c.clip);
    return `<tr>
      <td class="mono">${esc(c.code)}</td>
      <td>${esc(c.what)}</td>
      <td>${c.w === "both" ? "Claude + ChatGPT" : "ChatGPT"}</td>
      <td>${esc(clip ? `${clip.n}. ${clip.title}` : c.clip)}</td>
      <td><span class="row-acts"><button type="button" class="btn ghost small" data-edit-code="${i}" aria-label="แก้ไข ${esc(c.code)}">แก้ไข</button><button type="button" class="btn danger-ghost small" data-del-code="${i}" aria-label="ลบ ${esc(c.code)} จากคลิป ${esc(c.clip)}">ลบ</button></span></td>
    </tr>`;
  }).join("");
}

/* ---------- dialogs with unsaved-changes guard (modern-web-guidance: dialog) ---------- */
function guard(dialog, form) {
  form.addEventListener("input", () => (dialog.dataset.dirty = "1"));
  form.addEventListener("change", () => (dialog.dataset.dirty = "1"));
  const askOrClose = () => {
    if (dialog.dataset.dirty && !("confirming" in dialog.dataset)) {
      dialog.dataset.confirming = "";
      dialog.querySelector("[data-discard]").focus();
      return;
    }
    dialog.close();
  };
  dialog.addEventListener("cancel", (e) => {
    if (dialog.dataset.dirty && !("confirming" in dialog.dataset)) {
      e.preventDefault();
      askOrClose();
    }
  });
  dialog.querySelector("[data-cancel]").addEventListener("click", askOrClose);
  dialog.querySelector("[data-discard]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    delete dialog.dataset.dirty;
    delete dialog.dataset.confirming;
  });
  // The Discard button explains itself through the message beside it.
  dialog.querySelector("[data-discard]").setAttribute("aria-describedby", dialog.querySelector(".unsaved").id);
}

function open(dialog, form) {
  form.reset(); // clears :user-invalid from the last edit
  delete dialog.dataset.dirty;
  delete dialog.dataset.confirming;
}

/* ---------- skill form ---------- */
function compatFields(data, compat = {}) {
  $("compatFields").innerHTML = data.platforms.map((p) => {
    const [v = "y", n = ""] = compat[p.id] || [];
    return `<div><label for="cp-${p.id}">${esc(p.name)}</label>
      <select id="cp-${p.id}" name="cp-${p.id}">${["y", "l", "n"].map((o) => `<option value="${o}" ${o === v ? "selected" : ""}>${{ y: "ใช้ได้", l: "มีเงื่อนไข", n: "ใช้ไม่ได้" }[o]}</option>`).join("")}</select>
      <label for="cpn-${p.id}" class="visually-hidden">หมายเหตุ ${esc(p.name)}</label>
      <input id="cpn-${p.id}" name="cpn-${p.id}" value="${esc(n)}" placeholder="หมายเหตุ (ไม่บังคับ)"></div>`;
  }).join("");
}

let pairSeq = 0;
function pairRow(p = { label: "", b: "", a: "" }) {
  const k = ++pairSeq;
  const row = document.createElement("div");
  row.className = "pair-row";
  row.innerHTML = `<div class="row-top"><label class="visually-hidden" for="pl-${k}">หัวข้อคู่</label>
    <input id="pl-${k}" data-pair="label" placeholder="หัวข้อ เช่น ตัดคำที่ทำให้ดูเป็น AI" value="${esc(p.label)}">
    <button type="button" class="btn danger-ghost small" data-remove-pair aria-label="ลบคู่นี้">ลบ</button></div>
    <div class="two"><label class="visually-hidden" for="pb-${k}">ก่อน</label><textarea id="pb-${k}" data-pair="b" rows="2" placeholder="ก่อน">${esc(p.b)}</textarea>
    <label class="visually-hidden" for="pa-${k}">หลัง</label><textarea id="pa-${k}" data-pair="a" rows="2" placeholder="หลัง">${esc(p.a)}</textarea></div>`;
  return row;
}

function openSkill(data, index) {
  const dialog = $("skillDialog"), form = $("skillForm");
  open(dialog, form);
  editingSkill = index;
  const s = index >= 0 ? data.skills[index] : { compat: {}, examples: [], layout: "folder" };
  $("skillDialogTitle").textContent = index >= 0 ? `แก้ไข ${s.id}` : "เพิ่ม skill";
  const f = form.elements;
  for (const k of ["id", "file", "top", "doc", "deps", "category", "tagline", "goodFor", "cli"]) f[k].value = s[k] || "";
  f.layout.value = s.layout || "folder";
  $("categoryList").innerHTML = [...new Set(data.skills.map((x) => x.category).filter(Boolean))]
    .map((c) => `<option value="${esc(c)}"></option>`).join("");
  f.examples.value = (s.examples || []).join("\n");
  f.needsCode.checked = Boolean(s.needsCode);
  f.baNote.value = s.ba?.note || "";
  compatFields(data, s.compat);
  const custom = Boolean(s.ba?.custom);
  $("baCustomNote").hidden = !custom;
  $("addPair").hidden = custom;
  const rows = $("pairRows");
  rows.replaceChildren(...(custom ? [] : (s.ba?.pairs || []).map(pairRow)));
  f.id.setCustomValidity("");
  resyncForm(form);
  dialog.showModal();
}

function readSkill(data) {
  const f = $("skillForm").elements;
  const old = editingSkill >= 0 ? data.skills[editingSkill] : {};
  const s = { ...old };
  for (const k of ["id", "file", "top", "doc", "deps", "category", "tagline", "goodFor", "cli"]) {
    const v = f[k].value.trim();
    if (v) s[k] = v; else delete s[k];
  }
  s.layout = s.file ? f.layout.value : null;
  if (s.layout !== "renamed") delete s.top;
  s.examples = f.examples.value.split("\n").map((x) => x.trim()).filter(Boolean);
  s.needsCode = f.needsCode.checked;
  s.missing = !s.file;
  s.compat = Object.fromEntries(data.platforms.map((p) => {
    const n = f[`cpn-${p.id}`].value.trim();
    return [p.id, n ? [f[`cp-${p.id}`].value, n] : [f[`cp-${p.id}`].value]];
  }));
  const note = f.baNote.value.trim();
  if (old.ba?.custom) s.ba = { ...old.ba, note };
  else {
    const pairs = [...$("pairRows").children].map((row) => ({
      label: row.querySelector('[data-pair="label"]').value.trim(),
      b: row.querySelector('[data-pair="b"]').value.trim(),
      a: row.querySelector('[data-pair="a"]').value.trim(),
    })).filter((p) => p.b && p.a);
    if (pairs.length) s.ba = { note, pairs }; else delete s.ba;
  }
  return s;
}

/* ---------- code form ---------- */
function openCode(data, index) {
  const dialog = $("codeDialog"), form = $("codeForm");
  open(dialog, form);
  editingCode = index;
  const c = index >= 0 ? data.codes[index] : { w: "both", clip: data.clips[0]?.n };
  $("codeDialogTitle").textContent = index >= 0 ? `แก้ไข ${c.code}` : "เพิ่ม prompt code";
  $("c-clip").innerHTML = data.clips.map((x) => `<option value="${x.n}">${x.n}. ${esc(x.title)} (${esc(x.page)})</option>`).join("");
  const f = form.elements;
  f.code.value = c.code || "";
  f.what.value = c.what || "";
  f.alt.value = c.alt || "";
  f.clip.value = String(c.clip);
  form.querySelector(`[name="w"][value="${c.w}"]`).checked = true;
  resyncForm(form);
  dialog.showModal();
}

function readCode() {
  const f = $("codeForm").elements;
  const c = { clip: Number(f.clip.value), code: f.code.value.trim(), what: f.what.value.trim(), w: f.w.value };
  const alt = f.alt.value.trim();
  if (alt) c.alt = alt;
  return c;
}

/* ---------- confirm delete ---------- */
function confirmDelete(text, onOk) {
  const d = $("confirmDialog");
  $("confirmText").textContent = text;
  d.returnValue = "";
  d.addEventListener("close", () => {
    if (d.returnValue === "ok") onOk();
    d.returnValue = "";
  }, { once: true });
  d.showModal();
}

/* ---------- wiring ---------- */
export function initEditor() {
  guard($("skillDialog"), $("skillForm"));
  guard($("codeDialog"), $("codeForm"));

  // Light-dismiss fallback where closedby isn't supported (light-dismiss-a-dialog guide).
  const cd = $("confirmDialog");
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = cd.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    cd.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
    cd.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e)) cd.close(); });
  }

  $("skillForm").addEventListener("input", (e) => {
    if (e.target.name === "id") e.target.setCustomValidity("");
  });
  $("skillForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = store.current();
    const idField = e.target.elements.id;
    const clash = data.skills.some((s, i) => s.id === idField.value.trim() && i !== editingSkill);
    if (clash) {
      idField.setCustomValidity("ชื่อนี้มีอยู่แล้ว");
      idField.reportValidity();
      return;
    }
    const s = readSkill(data);
    const skills = [...data.skills];
    if (editingSkill >= 0) skills[editingSkill] = s; else skills.push(s);
    store.saveSkills(skills);
    $("skillDialog").close();
    status(`บันทึก ${s.id} แล้ว (เก็บในเบราว์เซอร์นี้)`);
  });
  $("codeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = store.current();
    const c = readCode();
    const codes = [...data.codes];
    if (editingCode >= 0) codes[editingCode] = c; else codes.push(c);
    store.saveCodes(codes);
    $("codeDialog").close();
    status(`บันทึก ${c.code} แล้ว (เก็บในเบราว์เซอร์นี้)`);
  });

  $("addPair").addEventListener("click", () => {
    const row = pairRow();
    $("pairRows").append(row);
    row.querySelector("input").focus();
    $("skillDialog").dataset.dirty = "1";
  });
  $("pairRows").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-pair]");
    if (!btn) return;
    btn.closest(".pair-row").remove();
    $("skillDialog").dataset.dirty = "1";
    $("addPair").focus();
  });

  $("addSkill").addEventListener("click", () => openSkill(store.current(), -1));
  $("addCode").addEventListener("click", () => openCode(store.current(), -1));

  document.getElementById("editor").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const data = store.current();
    if (t.dataset.editSkill) openSkill(data, Number(t.dataset.editSkill));
    else if (t.dataset.editCode) openCode(data, Number(t.dataset.editCode));
    else if (t.dataset.delSkill) {
      const i = Number(t.dataset.delSkill);
      confirmDelete(`ลบ skill "${data.skills[i].id}" ออกจากรายการ? ลบจากเบราว์เซอร์นี้เท่านั้น กด "ล้างการแก้ไขทั้งหมด" เพื่อกู้คืนได้`, () => {
        store.saveSkills(data.skills.filter((_, k) => k !== i));
        status(`ลบ ${data.skills[i].id} แล้ว`);
      });
    } else if (t.dataset.delCode) {
      const i = Number(t.dataset.delCode);
      confirmDelete(`ลบ prompt code "${data.codes[i].code}" ออกจากรายการ?`, () => {
        store.saveCodes(data.codes.filter((_, k) => k !== i));
        status(`ลบ ${data.codes[i].code} แล้ว`);
      });
    } else if (t.dataset.export) {
      store.exportFile(t.dataset.export);
      status(`ส่งออก ${t.dataset.export}.json แล้ว นำไปแทนไฟล์ site/data/${t.dataset.export}.json ใน repo`);
    }
  });

  $("resetDrafts").addEventListener("click", () => {
    if (!store.current().hasDrafts) {
      status("ยังไม่มีการแก้ไขให้ล้าง");
      return;
    }
    confirmDelete("ล้างการแก้ไขทั้งหมดในเบราว์เซอร์นี้ และกลับไปใช้ข้อมูลที่เผยแพร่อยู่?", () => {
      store.clearDrafts();
      status("ล้างการแก้ไขแล้ว กลับไปใช้ข้อมูลที่เผยแพร่อยู่");
    });
  });

  $("importFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const kind = store.importData(JSON.parse(await file.text()));
      status(`นำเข้า ${kind} จาก ${file.name} แล้ว`);
    } catch (err) {
      status(`นำเข้าไม่สำเร็จ: ${err.message.includes("JSON") ? "ไฟล์ไม่ใช่ JSON ที่ถูกต้อง" : err.message}`);
    }
    e.target.value = "";
  });
}
