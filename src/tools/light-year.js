/** 光年与宇宙距离计算器 */

const AU = 1.495978707e8; // km
const LY = 9.4607304725808e12; // km
const C = 299792.458; // km/s

const valueInput = document.getElementById('ly-input');
const unitSelect = document.getElementById('ly-unit');
const outKm = document.getElementById('ly-km');
const outAu = document.getElementById('ly-au');
const outLy = document.getElementById('ly-ly');
const outTime = document.getElementById('ly-time');

function fmtBig(n) {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  if (n >= 1e12) return `${(n / 1e12).toLocaleString('zh-CN', { maximumFractionDigits: 3 })} 万亿`;
  if (n >= 1e8) return `${(n / 1e8).toLocaleString('zh-CN', { maximumFractionDigits: 3 })} 亿`;
  if (n >= 1e4) return `${(n / 1e4).toLocaleString('zh-CN', { maximumFractionDigits: 2 })} 万`;
  return n.toLocaleString('zh-CN', { maximumFractionDigits: 2 });
}

function fmtTime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0 秒';
  if (seconds < 1) return `${(seconds * 1000).toFixed(0)} 毫秒`;
  if (seconds < 120) return `${seconds.toFixed(seconds < 10 ? 2 : 1)} 秒`;
  if (seconds < 7200) return `${(seconds / 60).toFixed(1)} 分钟`;
  if (seconds < 172800) return `${(seconds / 3600).toFixed(1)} 小时`;
  if (seconds < 31557600) return `${(seconds / 86400).toFixed(1)} 天`;
  const years = seconds / 31557600;
  if (years < 1000) return `${years.toFixed(2)} 年`;
  if (years < 1e6) return `${(years / 1000).toFixed(2)} 千年`;
  if (years < 1e9) return `${(years / 1e6).toFixed(2)} 百万年`;
  return `${(years / 1e8).toFixed(2)} 亿年`;
}

function calc() {
  const raw = Number(valueInput.value);
  const value = Number.isFinite(raw) && raw > 0 ? raw : 0;
  const unit = unitSelect.value;
  const km = unit === 'ly' ? value * LY : unit === 'au' ? value * AU : value;

  outKm.textContent = `${fmtBig(km)} km`;
  outAu.textContent = `${fmtBig(km / AU)} AU`;
  outLy.textContent = `${(km / LY).toLocaleString('zh-CN', { maximumFractionDigits: 6 })} ly`;
  outTime.textContent = fmtTime(km / C);
}

valueInput?.addEventListener('input', calc);
unitSelect?.addEventListener('change', calc);
calc();
