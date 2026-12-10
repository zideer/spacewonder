/** 宇宙尺度探索器：从 1 米到可观测宇宙 */

const levels = [
  { name: '人体', size: 1.7, unit: '米', note: '你伸开手臂的长度', m: 1.7 },
  { name: '城市', size: 10, unit: '千米', note: '骑车约半小时的距离', m: 1e4 },
  { name: '地球', size: '12,742', unit: '千米', note: '我们居住的星球直径', m: 1.2742e7 },
  { name: '月球轨道', size: '38.4 万', unit: '千米', note: '光走约 1.3 秒', m: 3.84e8 },
  { name: '太阳', size: '139.2 万', unit: '千米', note: '可装下约 130 万个地球', m: 1.392e9 },
  { name: '日地距离', size: '1.496 亿', unit: '千米', note: '1 天文单位（AU）', m: 1.496e11 },
  { name: '太阳系', size: '约 90 亿', unit: '千米', note: '以海王星轨道为大致边界', m: 9e12 },
  { name: '奥尔特云', size: '约 1', unit: '光年', note: '理论推断的彗星家园，边界不精确', m: 9.4607e15 },
  { name: '银河系', size: '约 10 万', unit: '光年', note: '太阳位于猎户臂，距银心约 2.6 万光年', m: 9.4607e20 },
  { name: '本星系群', size: '约 1,000 万', unit: '光年', note: '包含银河系、仙女座星系等', m: 9.4607e22 },
  { name: '可观测宇宙', size: '约 930 亿', unit: '光年', note: '光有时间走到的范围，不是整个宇宙', m: 8.8e26 },
];

const nameEl = document.getElementById('scale-name');
const sizeEl = document.getElementById('scale-size');
const noteEl = document.getElementById('scale-note');
const ring = document.getElementById('scale-ring');
const levelsBox = document.getElementById('scale-levels');
const compareBox = document.getElementById('scale-compare');

let current = 2;

function formatLength(m) {
  if (m < 1000) return `${m.toFixed(1)} 米`;
  if (m < 1e7) return `${(m / 1000).toLocaleString('zh-CN', { maximumFractionDigits: 1 })} 千米`;
  const ly = m / 9.4607e15;
  if (ly < 0.05) return `${(m / 1e8).toLocaleString('zh-CN', { maximumFractionDigits: 2 })} 亿千米`;
  if (ly < 1e4) return `${ly.toLocaleString('zh-CN', { maximumFractionDigits: 2 })} 光年`;
  return `${ly.toExponential(1).replace('e+', ' × 10^')} 光年`;
}

function formatLightTime(m) {
  const s = m / 299792458;
  if (s < 1) return '不到 1 秒';
  if (s < 60) return `${s.toFixed(s < 10 ? 1 : 0)} 秒`;
  if (s < 3600) return `${(s / 60).toFixed(1)} 分钟`;
  if (s < 86400) return `${(s / 3600).toFixed(1)} 小时`;
  if (s < 86400 * 365) return `${(s / 86400).toFixed(1)} 天`;
  return `${(s / (86400 * 365.25)).toLocaleString('zh-CN', { maximumFractionDigits: 2 })} 年`;
}

function expo(n) {
  const [m, e] = n.toExponential(2).split('e');
  return `${m} × 10<sup>${Number(e)}</sup>`;
}

function ratioText(ratio) {
  return ratio >= 10000 ? expo(ratio) : ratio.toLocaleString('zh-CN', { maximumFractionDigits: 0 });
}

function render() {
  const l = levels[current];
  nameEl.textContent = l.name;
  sizeEl.textContent = `${l.size} ${l.unit}`;
  noteEl.textContent = l.note;
  ring.style.animationDuration = `${60 + current * 8}s`;
  ring.style.inset = `${Math.max(2, 10 - current * 0.7)}%`;
  levelsBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.level) === current)));

  const prev = levels[current - 1];
  const ratio = prev ? l.m / prev.m : null;
  compareBox.innerHTML = `
    <div><span>与上一层的跨度比</span><b>${ratio ? `约 ${ratioText(ratio)} 倍` : '—'}</b></div>
    <div><span>光通过这一层需要</span><b>${formatLightTime(l.m)}</b></div>
    <div><span>换算成米</span><b>${expo(l.m)} m</b></div>
    <div><span>当前层级</span><b>第 ${current + 1} / ${levels.length} 层</b></div>`;
}

levelsBox?.querySelectorAll('button').forEach((b) => {
  b.addEventListener('click', () => {
    current = Number(b.dataset.level);
    render();
  });
});

document.getElementById('scale-prev')?.addEventListener('click', () => {
  current = Math.max(0, current - 1);
  render();
});
document.getElementById('scale-next')?.addEventListener('click', () => {
  current = Math.min(levels.length - 1, current + 1);
  render();
});
document.getElementById('scale-compare')?.setAttribute('aria-live', 'polite');

render();
