// Copy buttons (modern-web-guidance: copy-button).
// Markup: <span class="copy"><button type="button" class="copy-button" command="--copy" commandfor="ID" aria-label="…">…</button><span class="tip" role="status"></span></span>

const timers = new WeakMap();
let lastMessage = "";

export function copyButton(targetId, label, visible = "คัดลอก") {
  return `<span class="copy"><button type="button" class="copy-button" command="--copy" commandfor="${targetId}" aria-label="${label}"><span class="idle">${visible}</span><span class="done" aria-hidden="true">✓ แล้ว</span></button><span class="tip" role="status"></span></span>`;
}

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function report(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(timers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");
  let message = ok ? "คัดลอกแล้ว" : "คัดลอกไม่สำเร็จ";
  if (message === lastMessage) message += " ";
  lastMessage = message;
  tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => (tip.textContent = message));
  timers.set(button, setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    tip.textContent = "";
  }, 2000));
}

async function copy(button, target) {
  const text = target.matches("input, textarea") ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      if (!legacyCopy(text)) throw new Error("Copy failed");
    }
    report(button, true);
  } catch {
    report(button, false);
  }
}

export function initCopy() {
  if ("CommandEvent" in window) {
    // command events don't bubble: listen in the capture phase.
    document.addEventListener("command", (event) => {
      if (event.command === "--copy") copy(event.source, event.target);
    }, true);
  } else {
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute("commandfor"));
      if (target) copy(button, target);
    });
  }
}
