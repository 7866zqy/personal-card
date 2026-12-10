/* ============================================================
   名片交互：只有三件小事
   1) 鼠标位置 → 柔光跟随
   2) 顶部实时时钟
   3) 点击电话/邮箱 → 复制到剪贴板 + 提示
   ============================================================ */

const root = document.documentElement;

/* ---------- 1. 鼠标柔光 ---------- */
const finePointer = window.matchMedia('(pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (finePointer && !reduceMotion) {
  window.addEventListener('pointermove', (e) => {
    root.style.setProperty('--x', e.clientX + 'px');
    root.style.setProperty('--y', e.clientY + 'px');
  }, { passive: true });
}

/* ---------- 2. 实时时钟 ---------- */
const clock = document.getElementById('clock');

const pad = (n) => String(n).padStart(2, '0');

function tick() {
  if (!clock) return;
  const d = new Date();
  clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

tick();
setInterval(tick, 1000);

/* ---------- 3. 点击复制 ---------- */
const toast = document.getElementById('toast');
let toastTimer;

function showToast(text) {
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('on'), 1600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 老浏览器 / file:// 下的兜底方案
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}

document.querySelectorAll('[data-copy]').forEach((el) => {
  el.addEventListener('click', async (e) => {
    e.preventDefault();               // 阻止默认的拨号 / 发邮件
    const ok = await copyText(el.dataset.copy);
    showToast(ok ? '已复制：' + el.dataset.copy : '复制失败，请手动选择');
  });
});
