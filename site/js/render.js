// Handbook view rendering.
import { copyButton } from "./copy.js";

const REPO = "https://github.com/tanlull/skills";
const RAW = REPO + "/raw/main/";
const BLOB = REPO + "/blob/main/";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const DOT = { y: "ใช้ได้", l: "มีเงื่อนไข", n: "ใช้ไม่ได้" };

let uid = 0;
const nextId = (p) => `${p}-${++uid}`;

/* ---------- install text ---------- */
export function installCmd(s, dir) {
  const dl = `curl -fsSL ${RAW}${s.file} -o /tmp/${s.id}.zip`;
  let c;
  if (s.layout === "flat") c = `mkdir -p ${dir}/${s.id} && ${dl} && unzip -o /tmp/${s.id}.zip -d ${dir}/${s.id}/`;
  else if (s.layout === "renamed") c = `mkdir -p ${dir} && ${dl} && unzip -o /tmp/${s.id}.zip -d /tmp/ && rm -rf ${dir}/${s.id} && mv /tmp/${s.top} ${dir}/${s.id}`;
  else c = `mkdir -p ${dir} && ${dl} && unzip -o /tmp/${s.id}.zip -d ${dir}/`;
  if (s.deps && s.file) c += `\n${s.deps}`;
  return c;
}

export function agentPrompt(s, p) {
  const dir = p.dir || "~/.claude/skills";
  const agent = p.agent || "Claude Code";
  if (!s.file) {
    return `Set up the "${s.id}" skill for ${agent}. I will attach its SKILL.md file.
1. Save the attached file as ${dir}/${s.id}/SKILL.md (create the folder).
2. ${s.deps ? `Check these requirements: ${s.deps}.` : "No extra packages are needed."}
3. Show me the name and description lines from the frontmatter to confirm, and tell me if I need to restart ${agent}.`;
  }
  const lines = [
    `Install the "${s.id}" skill for ${agent} from the public GitHub repo tanlull/skills.`,
    `1. Download ${RAW}${s.file}. It is a zip archive, even if the extension is .skill.`,
    `2. Extract it so the final layout is ${dir}/${s.id}/SKILL.md${s.needsCode ? " with the scripts/ folder beside it" : ""}. The archive may or may not have a top-level folder, and that folder may have a different name (for example "${s.top || s.id}"), so move files until the path is exactly right. If ${dir}/${s.id} already exists, replace it.`,
  ];
  if (s.deps) lines.push(`3. Install the packages it needs: ${s.deps}`);
  lines.push(`${s.deps ? 4 : 3}. Open ${dir}/${s.id}/SKILL.md and show me its name and description lines to confirm. Do not change any other skills. Tell me if I need to restart ${agent}.`);
  lines.push("This works on macOS, Linux and Windows; use the right commands for my OS.");
  return lines.join("\n");
}

function codeBlock(text, label) {
  const id = nextId("cb");
  return `<div class="codeblock"><pre id="${id}">${esc(text)}</pre>${copyButton(id, label)}</div>`;
}

/* ---------- picker + howto ---------- */
export function renderPicker(data, platform) {
  document.getElementById("picker").innerHTML = data.platforms.map((p) =>
    `<button type="button" data-p="${p.id}" aria-pressed="${p.id === platform}">${esc(p.name)}</button>`).join("");
  const h = data.howto[platform];
  const name = data.platforms.find((p) => p.id === platform).name;
  // howto steps are trusted HTML from the repo's own data file.
  const aside = h.aside.replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>");
  document.getElementById("howto").innerHTML =
    `<div><span class="label">ติดตั้งใน ${esc(name)}</span><ol>${h.steps.map((s) => `<li>${s}</li>`).join("")}</ol></div><div class="aside">${aside}</div>`;
}

/* ---------- before / after ---------- */
const DOCX_BEFORE = "ปัญญาประดิษฐ์กำลังเปลี่ยนวิธีการเรียนการสอนในมหาวิทยาลัยไทย นักศึกษาใช้เครื่องมือเหล่านี้ช่วยสรุปบทเรียนและเตรียมสอบ แต่ผู้สอนต้องออกแบบการประเมินผลใหม่เพื่อวัดความเข้าใจจริง";
const DOCX_AFTER = "ปัญญาประดิษฐ์​กำลัง​เปลี่ยน​วิธี​การเรียน​การสอน​ใน​มหาวิทยาลัย​ไทย นักศึกษา​ใช้​เครื่องมือ​เหล่านี้​ช่วย​สรุป​บทเรียน​และ​เตรียม​สอบ แต่​ผู้สอน​ต้อง​ออกแบบ​การประเมินผล​ใหม่​เพื่อ​วัด​ความเข้าใจ​จริง";

function docxHtml() {
  const before = DOCX_BEFORE.split(" ").map((c) => `<span class="ch">${esc(c)}</span>`).join(" ");
  const after = DOCX_AFTER.split(" ").map((c) => c.split("​").map((w) => `<span class="w">${esc(w)}</span>`).join("<wbr>")).join(" ");
  const marked = esc(DOCX_AFTER).replace(/​/g, '<span class="zw" aria-hidden="true">|</span>');
  return `<div class="pair">
    <div class="side b">Word ตัดบรรทัดได้แค่ที่ช่องว่าง: ข้อความนี้มี <b>2</b> จุด บรรทัดจึงขาดก่อนเวลาและเหลือที่ว่างด้านขวา<div class="wrapbox">${before}</div></div>
    <div class="side a">หลังแทรก zero-width space: มีจุดตัดบรรทัด <b>28</b> จุด ข้อความจึงเต็มบรรทัด<div class="wrapbox">${after}</div></div>
  </div>
  <p class="note">ข้อความที่ script ส่งออก (<span class="zw">|</span> = zero-width space ที่มองไม่เห็นในเอกสารจริง):</p>
  <div class="xml" style="font-family:'Sarabun',var(--f-body);font-size:.9rem">${marked}</div>`;
}

function slidesHtml() {
  const rows = [["หัวข้อ", 20, 30], ["เนื้อหา", 14, 24], ["ที่มา", 10, 24]];
  const text = ["ผลการสำรวจการใช้ AI ของนักศึกษา", "นักศึกษา 72% ใช้ AI ช่วยสรุปบทเรียนทุกสัปดาห์", "ที่มา: แบบสอบถาม 2026"];
  const slide = (i, fam, label) => `<div class="slide" role="img" aria-label="${label}" style="font-family:${fam}">${text.map((t, k) => `<p style="font-size:${(rows[k][i] / 720 * 100 / 0.9).toFixed(2)}cqi;${k === 0 ? "font-weight:700" : ""}">${esc(t)}</p>`).join("")}</div>`;
  return `<div class="pair">
    <div class="side b">ฟอนต์เล็ก และตั้งแค่ <code>a:latin</code> ภาษาไทยจึงอาจแสดงเป็นฟอนต์อื่น${slide(1, "Arial,sans-serif", "สไลด์ก่อนแก้ ฟอนต์ 20, 14 และ 10 pt")}<div class="xml">&lt;a:rPr sz="2000" b="1"&gt;&lt;a:latin typeface="Arial"/&gt;&lt;/a:rPr&gt;</div></div>
    <div class="side a">ขยาย 1.5 เท่า ไม่ต่ำกว่า 24pt และตั้งฟอนต์ไทยครบ 3 ช่อง${slide(2, "'Sarabun',sans-serif", "สไลด์หลังแก้ ฟอนต์ 30, 24 และ 24 pt")}<div class="xml">&lt;a:rPr sz="3000" b="1"&gt;&lt;a:latin typeface="TH Sarabun New"/&gt;&lt;a:ea typeface="TH Sarabun New"/&gt;&lt;a:cs typeface="TH Sarabun New"/&gt;&lt;/a:rPr&gt;</div></div>
  </div>
  <table class="sizes"><thead><tr><th scope="col">ข้อความ</th><th scope="col">ก่อน</th><th scope="col">หลัง</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td class="mono">${r[1]} pt</td><td class="mono">${r[2]} pt${r[1] * 1.5 < r[2] ? ' <small style="color:var(--muted)">(ยกขึ้นถึงขั้นต่ำ)</small>' : ""}</td></tr>`).join("")}</tbody></table>
  <p class="note">สไลด์จำลองใช้ฟอนต์ Sarabun จาก Google Fonts แทน TH Sarabun New ขนาดตัวอักษรเทียบตามสัดส่วนสไลด์ 10 × 7.5 นิ้ว (ค่าเริ่มต้นของ python-pptx)</p>`;
}

function motionHtml() {
  const scenes = [
    ["Hook 0–5s", "ฝากเงิน 1,000 บาท ดอกเบี้ย 5% ต่อปี 30 ปีผ่านไปได้เท่าไร?"],
    ["คำถาม 5–12s", "ทำไมดอกเบี้ยทบต้นโตเร็วกว่าดอกเบี้ยธรรมดา"],
    ["ตัวอย่าง 12–25s", "ดอกเบี้ยธรรมดา: 1,000 + (50 × 30) = 2,500 บาท"],
    ["ตัวอย่าง 25–40s", "ดอกเบี้ยทบต้น: 1,000 × 1.05³⁰ ≈ 4,322 บาท กราฟสองเส้นค่อย ๆ แยกออกจากกัน"],
    ["สรุป 40–52s", "ดอกเบี้ยรอบก่อนกลายเป็นเงินต้นของรอบถัดไป"],
    ["CTA 52–60s", "ลองคำนวณเงินออมของตัวเองดู"],
  ];
  return `<div class="pair">
    <div class="side b">สิ่งที่คุณพิมพ์<div class="wrapbox" style="font-family:var(--f-body)">ทำวิดีโอ motion graphic แนวตั้ง 60 วินาที อธิบายเรื่อง ดอกเบี้ยทบต้น</div></div>
    <div class="side a">โครงเรื่องที่ skill วางก่อน render เป็น MP4 1080×1920, 30 fps<ol class="scenes">${scenes.map((s) => `<li><b>${s[0]}</b><span>${esc(s[1])}</span></li>`).join("")}</ol></div>
  </div>`;
}

const CUSTOM = { docx: docxHtml, slides: slidesHtml, motion: motionHtml };

function baHtml(s) {
  const d = s.ba;
  if (!d) return "";
  let inner = "";
  if (d.custom && CUSTOM[d.custom]) inner = CUSTOM[d.custom]();
  else if (d.pairs?.length) {
    inner = `<div class="pairs">${d.pairs.map((p) => `<div><div class="pair-label">${esc(p.label)}</div><div class="pair"><div class="side b">${esc(p.b).replace(/\n/g, "<br>")}</div><div class="side a">${esc(p.a).replace(/\n/g, "<br>")}</div></div></div>`).join("")}</div>`;
  } else return "";
  return `<div class="ba"><div class="ba-head"><span class="label">ก่อน / หลัง ใช้ skill</span><p class="note">${esc(d.note)}</p></div>${inner}</div>`;
}

/* ---------- skill cards ---------- */
function installBlock(s, p, tab) {
  if (!s.file) {
    const target = p.dir ? p : { dir: "~/.claude/skills", agent: "Claude Code" };
    return `<span class="label">ติดตั้ง</span>
      <p class="pill warn">ยังไม่มีไฟล์ SKILL.md ฉบับเต็มใน repo</p>
      <p class="note">ขอไฟล์จากผู้สอน แล้วใช้ prompt นี้ให้ agent ติดตั้ง</p>
      ${codeBlock(agentPrompt(s, target), `คัดลอก prompt ติดตั้ง ${s.id}`)}`;
  }
  const links = `<p class="note">ไฟล์: <a href="${BLOB}${esc(s.file)}">${esc(s.file)}</a>${s.doc ? ` · <a href="${BLOB}${esc(s.doc)}">ดู SKILL.md</a>` : ""}</p>`;
  if (!p.dir) {
    const extra = p.id === "claudeai"
      ? `<p class="note">${s.needsCode ? "ต้องเปิด Code execution ใน Settings ก่อน · " : ""}อัปโหลดไฟล์ที่ Settings → Capabilities → Skills</p>`
      : `<p class="note">${s.needsCode ? "ต้องใช้โหมดที่รันโค้ดได้ · " : ""}วิธีง่ายสุด: แนบ SKILL.md ในแชต แล้วพิมพ์ prompt ด้านล่าง</p>${codeBlock("อ่านไฟล์ SKILL.md ที่แนบมา แล้วทำงานตาม skill นี้: ", "คัดลอก prompt ใช้ SKILL.md")}`;
    return `<span class="label">ติดตั้งใน ${esc(p.name)}</span>
      <a class="btn ghost small" href="${RAW}${esc(s.file)}">ดาวน์โหลด ${esc(s.file)}</a>${extra}${links}`;
  }
  const body = tab === "cmd" ? codeBlock(installCmd(s, p.dir), `คัดลอกคำสั่งติดตั้ง ${s.id}`) : codeBlock(agentPrompt(s, p), `คัดลอก prompt ติดตั้ง ${s.id}`);
  const hint = tab === "cmd" ? `รันใน Terminal (macOS/Linux) จะติดตั้งที่ <code>${esc(p.dir)}/${esc(s.id)}/</code>` : `วาง prompt นี้ใน ${esc(p.name)} แล้วให้มันติดตั้งให้`;
  return `<span class="label">ติดตั้งใน ${esc(p.name)}</span>
    <div class="tabs" role="group" aria-label="วิธีติดตั้ง">
      <button type="button" data-tab="agent" data-s="${esc(s.id)}" aria-pressed="${tab !== "cmd"}">Prompt ให้ agent</button>
      <button type="button" data-tab="cmd" data-s="${esc(s.id)}" aria-pressed="${tab === "cmd"}">คำสั่ง Terminal</button>
    </div>${body}<p class="note">${hint}</p>${links}`;
}

export function skillText(s) {
  return [s.id, s.category, s.tagline, s.goodFor, ...(s.examples || []), s.deps, s.cli, s.file, ...(s.steps || []),
    s.ba?.note, ...(s.ba?.pairs || []).flatMap((p) => [p.label, p.b, p.a])].filter(Boolean).join(" ").replace(/<[^>]+>/g, "");
}

export function renderCards(skills, data, platform, tabs) {
  const p = data.platforms.find((x) => x.id === platform);
  document.getElementById("cardsEmpty").hidden = skills.length > 0;
  const card = (s) => {
    const c = s.compat || {};
    const st = c[platform]?.[0] || "n";
    const pills = [
      s.file ? '<span class="pill ok">Claude + ChatGPT</span>' : '<span class="pill plain">Claude Code / Codex</span>',
      s.needsCode && s.file ? '<span class="pill warn">ต้องรันโค้ดได้</span>' : "",
      !s.file ? '<span class="pill warn">มีแค่สรุป</span>' : "",
      `<span class="pill plain"><span class="dot ${st}">${esc(p.id === "claudeai" ? "Claude.ai" : p.name)}: ${DOT[st]}</span></span>`,
    ].join("");
    const examples = (s.examples || []).map((e) => {
      const id = nextId("ex");
      return `<li><span id="${id}">${esc(e)}</span>${copyButton(id, `คัดลอกตัวอย่าง: ${esc(e).slice(0, 40)}`)}</li>`;
    }).join("");
    return `<article class="card" id="skill-${esc(s.id)}" aria-labelledby="t-${esc(s.id)}">
      <div class="card-top">
        <div><h4 id="t-${esc(s.id)}">${esc(s.id)}</h4><p class="tagline">${esc(s.tagline)}</p>${s.goodFor ? `<p class="req">เหมาะกับ: ${esc(s.goodFor)}</p>` : ""}</div>
        <div class="meta">${pills}</div>
      </div>
      <div class="card-body">
        <div>
          <span class="label">ลองสั่งแบบนี้</span>
          <ul class="examples">${examples}</ul>
          ${s.cli ? `<span class="label" style="margin-top:16px">รันเองจากโฟลเดอร์ skill</span>${codeBlock(s.cli, `คัดลอกคำสั่งรัน ${s.id}`)}` : ""}
          ${s.deps ? `<p class="req">ต้องติดตั้งก่อน: <code>${esc(s.deps)}</code></p>` : ""}
        </div>
        <div>${installBlock(s, p, tabs[s.id])}</div>
      </div>
      ${baHtml(s)}
      ${s.steps?.length ? `<details class="more"><summary>ขั้นตอนการทำงานของ skill (${s.steps.length} ขั้น)</summary><ol>${s.steps.map((x) => `<li>${esc(x.replace(/<\/?b>/g, ""))}</li>`).join("")}</ol></details>` : ""}
    </article>`;
  };
  const groups = groupBy(skills, (s) => s.category || OTHER);
  document.getElementById("catNav").innerHTML = groups.length > 1
    ? groups.map(([name, list], i) => `<a class="chip" href="#cat-${i}">${esc(name)} <span class="count">${list.length}</span></a>`).join("")
    : "";
  document.getElementById("cards").innerHTML = groups.map(([name, list], i) => `
    <section class="cat" id="cat-${i}" aria-labelledby="cat-${i}-t">
      <h3 class="cat-title" id="cat-${i}-t">${esc(name)} <span class="count">${list.length} skill</span></h3>
      <div class="cards">${list.map(card).join("")}</div>
    </section>`).join("");
}

const OTHER = "อื่น ๆ";
/** Groups items by key, keeping first-seen order (so the JSON order decides the group order). */
export function groupBy(items, key) {
  const map = new Map();
  for (const it of items) {
    const k = key(it);
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(it);
  }
  return [...map];
}

export function renderMatrix(data) {
  const cols = data.platforms;
  const cell = (v, n) => `<td><span class="dot ${v}">${DOT[v]}${n ? ` <small>${esc(n)}</small>` : ""}</span></td>`;
  document.getElementById("matrix").innerHTML =
    `<thead><tr><th scope="col">Skill</th>${cols.map((p) => `<th scope="col">${esc(p.name)}</th>`).join("")}</tr></thead><tbody>` +
    data.skills.map((s) => `<tr><th scope="row" class="mono"><a href="#skill-${esc(s.id)}">${esc(s.id)}</a></th>${cols.map((p) => cell(...(s.compat?.[p.id] || ["n"]))).join("")}</tr>`).join("") +
    `<tr><th scope="row">Prompt codes (สร้าง/แต่งภาพ)</th>${cell("n")}${cell("n")}${cell("n")}${cell("y")}</tr>` +
    `<tr><th scope="row">Prompt codes (diagram, mind map, flashcards)</th>${cell("l", "พิมพ์เป็นประโยค")}${cell("l", "พิมพ์เป็นประโยค")}${cell("n")}${cell("y")}</tr></tbody>`;
}

export function codeText(r, clip) {
  return [r.code, r.what, r.alt, clip?.category, clip?.title, clip?.page, clip?.how, r.w === "both" ? "claude chatgpt" : "chatgpt"].filter(Boolean).join(" ");
}

export function renderCodes(rows, clips) {
  document.getElementById("codesEmpty").hidden = rows.length > 0;
  const row = (r) => {
    const c = clips.find((x) => x.n === r.clip) || {};
    const idCode = nextId("code"), idAlt = nextId("alt");
    const badge = r.w === "both" ? '<span class="pill ok">Claude + ChatGPT</span>' : '<span class="pill gpt">ChatGPT เท่านั้น</span>';
    return `<tr>
      <td class="c" id="${idCode}">${esc(r.code)}</td>
      <td>${esc(r.what)}${r.alt ? `<span class="alt"><b>ใน Claude พิมพ์ว่า:</b> <span id="${idAlt}">${esc(r.alt)}</span></span>` : ""}</td>
      <td>${badge}</td>
      <td class="src">${esc(c.title)}<br>${esc(c.page)}<br><span style="font-size:.8rem">${esc(c.how)}</span></td>
      <td><div class="acts">${copyButton(idCode, `คัดลอกโค้ด ${esc(r.code)}`)}${r.alt ? copyButton(idAlt, `คัดลอกประโยคสำหรับ Claude ของ ${esc(r.code)}`, "คัดลอกประโยค") : ""}</div></td>
    </tr>`;
  };
  const catOf = (r) => clips.find((x) => x.n === r.clip)?.category || OTHER;
  document.getElementById("codeRows").innerHTML = groupBy(rows, catOf).map(([name, list]) =>
    `<tr class="group"><th colspan="5" scope="colgroup">${esc(name)} <span class="count">${list.length} โค้ด</span></th></tr>${list.map(row).join("")}`,
  ).join("");
}

/* ---------- search highlight (modern-web-guidance: highlight-text-ranges) ---------- */
export function highlight(terms, roots) {
  if (!("highlights" in CSS)) return; // highlighting is decorative; text stays legible without it
  CSS.highlights.clear();
  if (!terms.length) return;
  const ranges = [];
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = n.nodeValue.toLowerCase();
      for (const t of terms) {
        let i = text.indexOf(t);
        while (i !== -1) {
          const r = new Range();
          r.setStart(n, i);
          r.setEnd(n, i + t.length);
          ranges.push(r);
          i = text.indexOf(t, i + t.length);
        }
      }
    }
  }
  if (ranges.length) CSS.highlights.set("search", new Highlight(...ranges));
}
