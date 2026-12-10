/**
 * SpaceWonder 原创 SVG 插画生成器
 * 所有图像均为程序化原创矢量插画，不依赖任何远程图片。
 */

const TONES = {
  'earth-moon': ['#3E7BD6', '#1B4E9C', '#E7F0FF'],
  'solar-system': ['#E08A2B', '#9B5410', '#FFF2DF'],
  stars: ['#C9A227', '#8A6A00', '#FFF6DA'],
  galaxies: ['#7666C5', '#4A3C92', '#EFEBFF'],
  'black-holes': ['#6C5CE7', '#2F2570', '#EEEAFF'],
  universe: ['#2F7E9E', '#14506A', '#E4F6FB'],
  'space-history': ['#D2603A', '#8E3417', '#FFEDE5'],
  'china-space': ['#C43B45', '#7C1620', '#FFE9EA'],
  'space-probes': ['#2E8FA8', '#136073', '#E3F7FB'],
  exoplanets: ['#3E9B72', '#1C6246', '#E6F8EF'],
  'space-life': ['#E0753F', '#9A4518', '#FFF0E6'],
  astronomy: ['#4C7BC9', '#24447F', '#E8F0FF'],
};

const rnd = (seed) => {
  let s = seed % 2147483647 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const hash = (str) => [...str].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100000, 7);

function stars(w, h, seed = 7, count = 90, opacity = 1) {
  const r = rnd(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = (r() * w).toFixed(1);
    const y = (r() * h).toFixed(1);
    const size = (r() * 1.8 + 0.4).toFixed(2);
    const o = (r() * 0.7 + 0.25) * opacity;
    out += `<circle cx="${x}" cy="${y}" r="${size}" fill="#fff" opacity="${o.toFixed(2)}"/>`;
  }
  return out;
}

function glow(cx, cy, r, color, opacity = 0.55) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#g-${color.replace('#', '')})" opacity="${opacity}"/>`;
}

function defs(prefix, colors) {
  return `<defs>
    <radialGradient id="g-${prefix}" cx="38%" cy="32%" r="75%">
      <stop offset="0%" stop-color="${colors[2]}"/>
      <stop offset="48%" stop-color="${colors[0]}"/>
      <stop offset="100%" stop-color="${colors[1]}"/>
    </radialGradient>
    <radialGradient id="neb-${prefix}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${colors[0]}" stop-opacity=".55"/>
      <stop offset="65%" stop-color="${colors[0]}" stop-opacity=".16"/>
      <stop offset="100%" stop-color="${colors[0]}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sky-${prefix}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#080F26"/>
      <stop offset="55%" stop-color="#101B3C"/>
      <stop offset="100%" stop-color="#1B2450"/>
    </linearGradient>
    <filter id="blur-${prefix}" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="26"/>
    </filter>
    <filter id="soft-${prefix}" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
  </defs>`;
}

/** 通用星球球体 */
export function sphere({ id = 'p', cx, cy, r, colors, bands = 0, craters = 0, ring = false, seed = 3, tilt = 0 }) {
  const rand = rnd(seed);
  let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#g-${id})"/>`;
  if (bands) {
    body += `<clipPath id="clip-${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#clip-${id})" opacity=".5">`;
    for (let i = -bands; i <= bands; i++) {
      const y = cy + (i * r) / (bands + 0.8);
      const w = Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)) * 2;
      body += `<ellipse cx="${cx}" cy="${y.toFixed(1)}" rx="${(w / 2).toFixed(1)}" ry="${(r / (bands * 3.2)).toFixed(1)}" fill="${colors[1]}" opacity="${(0.25 + rand() * 0.35).toFixed(2)}"/>`;
    }
    body += '</g>';
  }
  if (craters) {
    body += `<clipPath id="cc-${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#cc-${id})" opacity=".3">`;
    for (let i = 0; i < craters; i++) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand()) * r * 0.9;
      const cr = rand() * r * 0.16 + r * 0.03;
      body += `<circle cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d).toFixed(1)}" r="${cr.toFixed(1)}" fill="${colors[1]}" opacity=".55"/>`;
    }
    body += '</g>';
  }
  if (ring) {
    body += `<g transform="rotate(${tilt} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${r * 1.85}" ry="${r * 0.42}" fill="none" stroke="${colors[2]}" stroke-width="${Math.max(2, r * 0.1)}" opacity=".8"/><ellipse cx="${cx}" cy="${cy}" rx="${r * 1.55}" ry="${r * 0.32}" fill="none" stroke="${colors[0]}" stroke-width="${Math.max(1, r * 0.05)}" opacity=".65"/></g>`;
  }
  // 高光
  body += `<ellipse cx="${cx - r * 0.3}" cy="${cy - r * 0.34}" rx="${r * 0.42}" ry="${r * 0.3}" fill="#fff" opacity=".13" transform="rotate(-28 ${cx - r * 0.3} ${cy - r * 0.34})"/>`;
  return body;
}

function astronaut(x, y, s = 1, flip = false) {
  const k = `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`;
  return `<g transform="${k}">
    <ellipse cx="0" cy="52" rx="46" ry="9" fill="#55C6D5" opacity=".12"/>
    <path d="M-26 34c-4 10-8 18-13 25 7 5 14 4 18-1l8-17z" fill="#E9EEFB"/>
    <path d="M-12 36c-2 12-2 20 2 26h12c5-8 7-17 6-26z" fill="#C7D3EC"/>
    <path d="M12 36c1 11 4 19 9 25 6-2 10-6 11-11l-9-14z" fill="#DCE4F6"/>
    <rect x="-24" y="-14" width="48" height="52" rx="17" fill="#F8FAFF"/>
    <rect x="-17" y="-1" width="35" height="27" rx="9" fill="#9FB4D8" opacity=".5"/>
    <circle cx="17" cy="10" r="4" fill="#55C6D5"/>
    <circle cx="-2" cy="-6" r="15" fill="#F8FAFF"/>
    <path d="M-13 -7a14 13 0 0 1 25-4c4 7 3 15-3 19-4 3-9 4-13 2 3-3 5-7 5-11 0-4-2-7-5-9z" fill="#263C73" opacity=".88"/>
    <path d="M-12 -10a15 15 0 0 1 26-2" fill="none" stroke="#FFD56A" stroke-width="2.4" opacity=".9"/>
    <rect x="-25" y="3" width="10" height="20" rx="5" fill="#FF9C65"/>
    <rect x="15" y="3" width="10" height="20" rx="5" fill="#FF9C65"/>
    <circle cx="-19" cy="38" r="7" fill="#55C6D5" opacity=".6"/>
  </g>`;
}

function robot(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="40" rx="30" ry="6" fill="#55C6D5" opacity=".14"/>
    <line x1="0" y1="-34" x2="0" y2="-24" stroke="#9FB4D8" stroke-width="3"/>
    <circle cx="0" cy="-37" r="4" fill="#FFD56A"/>
    <rect x="-21" y="-24" width="42" height="34" rx="12" fill="#F8FAFF"/>
    <rect x="-14" y="-17" width="28" height="17" rx="7" fill="#101B3C"/>
    <circle cx="-6" cy="-8" r="3" fill="#55C6D5"/>
    <circle cx="6" cy="-8" r="3" fill="#55C6D5"/>
    <rect x="-16" y="10" width="32" height="20" rx="8" fill="#E9EEFB"/>
    <circle cx="0" cy="20" r="5" fill="#7666C5" opacity=".7"/>
    <rect x="-27" y="12" width="8" height="18" rx="4" fill="#C7D3EC"/>
    <rect x="19" y="12" width="8" height="18" rx="4" fill="#C7D3EC"/>
  </g>`;
}

/** 星云背景 */
function nebula(w, h, colors, prefix, seed = 5) {
  const r = rnd(seed);
  let out = `<g filter="url(#blur-${prefix})">`;
  for (let i = 0; i < 5; i++) {
    out += `<ellipse cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" rx="${(w * (0.14 + r() * 0.2)).toFixed(0)}" ry="${(h * (0.16 + r() * 0.24)).toFixed(0)}" fill="${colors[i % 2 === 0 ? 0 : 2]}" opacity="${(0.16 + r() * 0.16).toFixed(2)}"/>`;
  }
  return out + '</g>';
}

/* ---------------- 专题封面 ---------------- */

export function topicCover(slug) {
  const [c0, c1, c2] = TONES[slug] || ['#7666C5', '#263C73', '#F8FAFF'];
  const w = 800;
  const h = 450;
  const seed = hash(slug);
  let art = '';
  switch (slug) {
    case 'earth-moon':
      art = `
        <circle cx="560" cy="300" r="250" fill="url(#g-${slug})" opacity=".13"/>
        ${sphere({ id: slug + '-e', cx: 545, cy: 300, r: 165, colors: ['#3E8EDE', '#1B4E9C', '#8FE0F0'], seed: 11 })}
        <path d="M470 175c40 18 62 60 62 108 0 55-30 100-78 124-60-20-104-76-104-140 0-38 15-72 39-98 26 10 56 12 81 6z" fill="#55C6D5" opacity=".55"/>
        <path d="M600 230c30 8 52 30 60 58-18 24-44 38-72 36 10-32 14-64 12-94z" fill="#F8FAFF" opacity=".28"/>
        ${sphere({ id: slug + '-m', cx: 300, cy: 175, r: 78, colors: ['#C7D3EC', '#7C88A8', '#F8FAFF'], craters: 16, seed: 4 })}
        <path d="M228 110c36-10 74-4 98 16" stroke="#fff" stroke-width="2" opacity=".25" fill="none"/>
      `;
      break;
    case 'solar-system':
      art = `
        <circle cx="120" cy="230" r="170" fill="url(#g-${slug})" opacity=".22" filter="url(#soft-${slug})"/>
        <circle cx="120" cy="230" r="74" fill="#FFD56A"/>
        <circle cx="120" cy="230" r="60" fill="#FF9C65" opacity=".65"/>
        <g fill="none" stroke="#F8FAFF" opacity=".22">
          <ellipse cx="120" cy="230" rx="180" ry="120"/><ellipse cx="120" cy="230" rx="240" ry="162"/><ellipse cx="120" cy="230" rx="310" ry="208"/><ellipse cx="120" cy="230" rx="380" ry="256"/>
        </g>
        ${sphere({ id: slug + '-1', cx: 300, cy: 170, r: 13, colors: ['#B9A48E', '#6E5C4A', '#F0E6D8'], craters: 5, seed: 2 })}
        ${sphere({ id: slug + '-2', cx: 352, cy: 345, r: 20, colors: ['#E8B96A', '#9B6A28', '#FFF0CC'], seed: 3 })}
        ${sphere({ id: slug + '-3', cx: 430, cy: 236, r: 22, colors: ['#3E8EDE', '#174E8F', '#9FE6FF'], seed: 4 })}
        ${sphere({ id: slug + '-4', cx: 500, cy: 300, r: 17, colors: ['#D25A3C', '#7C2A18', '#F2C0A8'], craters: 4, seed: 5 })}
        ${sphere({ id: slug + '-5', cx: 588, cy: 168, r: 44, colors: ['#D9A57B', '#8B5A3C', '#FFF0DC'], bands: 4, seed: 6 })}
        ${sphere({ id: slug + '-6', cx: 690, cy: 330, r: 34, colors: ['#E3C58C', '#9C7A44', '#FFF6DE'], ring: true, tilt: -22, seed: 7 })}
      `;
      break;
    case 'stars':
      art = `
        <circle cx="380" cy="230" r="210" fill="url(#g-${slug})" opacity=".16" filter="url(#soft-${slug})"/>
        <g transform="translate(520 220)">
          ${Array.from({ length: 14 }, (_, i) => `<path d="M0 -160 12 -40 0 0 -12 -40z" fill="#FFF6DA" opacity="${(0.25 + (i % 3) * 0.2).toFixed(2)}" transform="rotate(${i * 25.7})"/>`).join('')}
          <circle r="58" fill="#FFF6DA"/><circle r="42" fill="#FFD56A"/>
          <circle cx="-12" cy="-14" r="16" fill="#fff" opacity=".5"/>
        </g>
        <path d="M70 370c60-120 150-190 250-210 80-15 140 10 180 60-70 10-130 40-180 90-60 60-120 80-250 60z" fill="${c2}" opacity=".12" filter="url(#soft-${slug})"/>
        ${stars(w, h, seed + 3, 55, 0.9)}
      `;
      break;
    case 'galaxies':
      art = `
        <g transform="translate(430 230) rotate(-18)">
          ${Array.from({ length: 5 }, (_, i) => `<ellipse rx="${80 + i * 42}" ry="${34 + i * 22}" fill="none" stroke="${i % 2 ? c2 : c0}" stroke-width="${9 - i}" opacity="${0.42 - i * 0.06}" transform="rotate(${i * 22})"/>`).join('')}
          <ellipse rx="300" ry="120" fill="url(#neb-${slug})" opacity=".9"/>
          <ellipse rx="54" ry="30" fill="#FFF6DA" opacity=".95"/>
          <ellipse rx="26" ry="14" fill="#fff"/>
          ${Array.from({ length: 26 }, (_, i) => {
            const a = i * 1.7;
            const rr = 90 + i * 8;
            return `<circle cx="${(Math.cos(a) * rr).toFixed(0)}" cy="${(Math.sin(a) * rr * 0.42).toFixed(0)}" r="${(1.6 + (i % 3)).toFixed(1)}" fill="${i % 2 ? '#FFF6DA' : c2}" opacity=".8"/>`;
          }).join('')}
        </g>
        ${sphere({ id: slug + '-p', cx: 132, cy: 356, r: 13, colors: [c0, c1, c2], seed: 8 })}
      `;
      break;
    case 'black-holes':
      art = `
        <g transform="translate(430 232) rotate(-7)">
          <ellipse rx="290" ry="66" fill="none" stroke="${c0}" stroke-width="40" opacity=".2" filter="url(#soft-${slug})"/>
          <ellipse rx="258" ry="60" fill="none" stroke="#FF9C65" stroke-width="20" opacity=".92"/>
          <ellipse rx="236" ry="50" fill="none" stroke="#FFD56A" stroke-width="5" opacity=".95"/>
          <ellipse rx="170" ry="36" fill="none" stroke="#FFD56A" stroke-width="3" opacity=".7"/>
          <ellipse rx="300" ry="78" fill="none" stroke="${c2}" stroke-width="1.4" opacity=".25"/>
          <path d="M-236 0a236 50 0 0 1 472 0" fill="none" stroke="#FFF6DA" stroke-width="7" opacity=".75"/>
          <path d="M-150-52C-100-168 100-168 150-52" fill="none" stroke="#FFD56A" stroke-width="4.5" opacity=".9"/>
          <path d="M-150 52C-100 168 100 168 150 52" fill="none" stroke="${c0}" stroke-width="3" opacity=".55"/>
          <circle r="104" fill="#02040A"/>
          <circle r="104" fill="none" stroke="#05070F" stroke-width="6"/>
          <circle r="108" fill="none" stroke="#FFF6DA" stroke-width="2.4" opacity=".85"/>
          <path d="M-108-8a108 108 0 0 1 216 0" fill="none" stroke="#FFD56A" stroke-width="2" opacity=".4"/>
        </g>
        ${stars(w, h, seed + 9, 70, 0.8)}
      `;
      break;
    case 'universe':
      art = `
        <g transform="translate(410 230)">
          ${[70, 120, 175, 235, 300].map((r, i) => `<circle r="${r}" fill="none" stroke="${i % 2 ? c0 : c2}" stroke-width="${2.4 - i * 0.25}" opacity="${0.5 - i * 0.07}" stroke-dasharray="${i % 2 ? '6 10' : 'none'}"/>`).join('')}
          <circle r="26" fill="${c2}" opacity=".9"/>
          ${Array.from({ length: 40 }, (_, i) => {
            const a = i * 2.399;
            const rr = 40 + (i % 9) * 30;
            return `<circle cx="${(Math.cos(a) * rr).toFixed(0)}" cy="${(Math.sin(a) * rr * 0.72).toFixed(0)}" r="${(i % 3) + 1.2}" fill="${c2}" opacity="${(0.2 + (i % 4) * 0.15).toFixed(2)}"/>`;
          }).join('')}
        </g>
        <path d="M40 60c120 40 180 110 210 190" stroke="${c2}" stroke-width="1.4" opacity=".2" fill="none" stroke-dasharray="4 8"/>
      `;
      break;
    case 'space-history':
      art = `
        <path d="M120 400c60-90 130-120 210-120 110 0 190 50 260 130" fill="none" stroke="${c2}" stroke-width="2" opacity=".2" stroke-dasharray="5 8"/>
        <g transform="translate(400 190) rotate(18)">
          <path d="M0-130c34 30 52 74 52 128v34H-52v-34C-52-56-34-100 0-130z" fill="${c2}"/>
          <path d="M0-130c-20 26-32 56-38 92h76c-6-36-18-66-38-92z" fill="#F8FAFF" opacity=".85"/>
          <circle cy="-42" r="17" fill="${c1}"/>
          <circle cy="-42" r="10" fill="#55C6D5"/>
          <path d="M-52 32-92 76v26l40-22M52 32l40 44v26l-40-22" fill="${c0}"/>
          <path d="M-16 76c0 50 4 84 16 104 12-20 16-54 16-104z" fill="#FFD56A" opacity=".9"/>
        </g>
        <circle cx="400" cy="300" r="260" fill="url(#neb-${slug})" opacity=".5"/>
        ${stars(w, h, seed + 2, 60, 0.9)}
      `;
      break;
    case 'china-space':
      art = `
        <circle cx="580" cy="180" r="230" fill="url(#neb-${slug})" opacity=".7"/>
        <g transform="translate(560 220) rotate(-12)">
          <path d="M-70-120h140v150h-140z" fill="#F8FAFF" opacity=".16"/>
          <rect x="-92" y="-30" width="48" height="96" rx="10" fill="#E9EEFB"/>
          <rect x="44" y="-30" width="48" height="96" rx="10" fill="#E9EEFB"/>
          <rect x="-36" y="-52" width="72" height="96" rx="14" fill="#F8FAFF"/>
          <rect x="-22" y="-36" width="44" height="26" rx="8" fill="#263C73"/>
          <path d="M-36-52 0-96l36 44z" fill="${c0}"/>
          <circle cx="0" cy="10" r="9" fill="${c0}" opacity=".8"/>
          <path d="M-136 10h-40v56h40M136 10h40v56h-40" fill="none" stroke="#FFD56A" stroke-width="4" opacity=".7"/>
        </g>
        <g transform="translate(210 330) rotate(20)">
          <path d="M0-90c26 22 40 54 40 96v24h-80v-24C-40-36-26-68 0-90z" fill="#F8FAFF"/>
          <circle cy="-28" r="12" fill="${c1}"/>
          <path d="M-40 30-66 60v20l26-16M40 30l26 30v20L40 64" fill="${c0}"/>
          <path d="M-12 60c0 32 4 54 12 68 8-14 12-36 12-68z" fill="#FFD56A"/>
        </g>
        <path d="M60 80c60 20 100 60 120 120" stroke="#FFD56A" stroke-width="2" opacity=".3" fill="none"/>
        ${stars(w, h, seed + 1, 34, 0.8)}
      `;
      break;
    case 'space-probes':
      art = `
        <g transform="translate(400 210)">
          <circle r="170" fill="none" stroke="${c2}" stroke-width="1.4" opacity=".25" stroke-dasharray="3 7"/>
          <g transform="rotate(-18)">
            <rect x="-26" y="-30" width="52" height="60" rx="8" fill="#F8FAFF"/>
            <rect x="-64" y="-16" width="38" height="32" rx="4" fill="${c0}"/>
            <rect x="26" y="-16" width="38" height="32" rx="4" fill="${c0}"/>
            <line x1="-64" y1="-16" x2="-56" y2="-16" stroke="#fff" stroke-width="2" opacity=".5"/>
            <circle cy="-10" r="8" fill="#263C73"/>
            <path d="M-10 30 14 62h-26z" fill="#9FB4D8"/>
          </g>
          <ellipse cx="0" cy="120" rx="110" ry="22" fill="none" stroke="${c2}" stroke-width="2" opacity=".4"/>
          <ellipse cx="0" cy="160" rx="160" ry="32" fill="none" stroke="${c2}" stroke-width="2" opacity=".2"/>
        </g>
        ${sphere({ id: slug + '-pl', cx: 630, cy: 340, r: 46, colors: ['#D25A3C', '#7C2A18', '#F2C0A8'], craters: 9, seed: 12 })}
      `;
      break;
    case 'exoplanets':
      art = `
        <circle cx="240" cy="200" r="150" fill="url(#g-${slug})" opacity=".25" filter="url(#soft-${slug})"/>
        <circle cx="230" cy="190" r="92" fill="#FFD56A"/>
        <circle cx="230" cy="190" r="76" fill="#F8FAFF" opacity=".25"/>
        ${sphere({ id: slug + '-ex', cx: 520, cy: 250, r: 58, colors: ['#55C6D5', '#1C6246', '#E6F8EF'], bands: 3, seed: 14 })}
        <path d="M373 150c50-20 96-20 146 4" stroke="#F8FAFF" stroke-width="2" opacity=".5" fill="none" stroke-dasharray="6 8"/>
        <path d="M120 380h560M120 380v-40" stroke="${c2}" stroke-width="1.6" opacity=".3"/>
        <path d="M122 344l60 14 60-14 60 14 60-14 60 14 60-14 60 14 58-14" fill="none" stroke="${c0}" stroke-width="3" opacity=".8"/>
        ${stars(w, h, seed + 4, 42, 0.6)}
      `;
      break;
    case 'space-life':
      art = `
        <circle cx="420" cy="250" r="250" fill="url(#neb-${slug})" opacity=".85"/>
        <g transform="translate(380 240)">${astronaut(0, 0, 1.7)}</g>
        <g transform="translate(640 360)">${robot(0, 0, 1.1)}</g>
        <path d="M120 120c40 30 50 80 20 130" stroke="${c2}" stroke-width="2" opacity=".3" fill="none"/>
        ${sphere({ id: slug + '-e', cx: 660, cy: 120, r: 60, colors: ['#3E8EDE', '#1B4E9C', '#8FE0F0'], seed: 21 })}
      `;
      break;
    case 'astronomy':
    default:
      art = `
        <path d="M0 360c120-30 220-20 320 0s260 20 480-10v100H0z" fill="#0A1229"/>
        <path d="M0 380c140-40 240-20 340 0s260 10 460-20v90H0z" fill="#111B3C"/>
        <g transform="translate(470 250)">
          <rect x="-6" y="40" width="12" height="130" rx="5" fill="#C7D3EC"/>
          <path d="M-60 44-30 88h60L60 44z" fill="#9FB4D8"/>
          <g transform="rotate(-28)">
            <rect x="-90" y="-16" width="170" height="34" rx="15" fill="${c2}"/>
            <rect x="-96" y="-22" width="42" height="46" rx="10" fill="${c0}"/>
            <circle cx="-98" cy="0" r="10" fill="#55C6D5"/>
          </g>
        </g>
        <path d="M300 120c40 10 80 30 110 60" stroke="#FFD56A" stroke-width="2" opacity=".4" fill="none" stroke-dasharray="4 8"/>
        <circle cx="260" cy="110" r="34" fill="#FFF6DA" opacity=".9"/>
        <circle cx="248" cy="100" r="30" fill="#101B3C" opacity=".95"/>
        ${stars(w, h, seed + 6, 120, 1)}
      `;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="专题封面插画">
    ${defs(slug, [c0, c1, c2])}
    <rect width="${w}" height="${h}" fill="url(#sky-${slug})"/>
    ${nebula(w, h, [c0, c1, c2], slug, seed)}
    ${art}
    <rect width="${w}" height="${h}" fill="url(#vig-${slug})"/>
    <defs><radialGradient id="vig-${slug}" cx="50%" cy="46%" r="72%"><stop offset="60%" stop-color="#050A1C" stop-opacity="0"/><stop offset="100%" stop-color="#050A1C" stop-opacity=".55"/></radialGradient></defs>
  </svg>`;
}

/* ---------------- 星球图 ---------------- */

const PLANET_ART = {
  mercury: { colors: ['#CDBBA6', '#6E5C4A', '#FFF3E2'], craters: 22 },
  venus: { colors: ['#F0CC8E', '#9B6A28', '#FFF6DF'], bands: 3 },
  earth: { colors: ['#3E8EDE', '#174E8F', '#9FE6FF'], bands: 0, land: true },
  mars: { colors: ['#D9704A', '#7C2A18', '#F2C0A8'], craters: 14 },
  jupiter: { colors: ['#E0B58C', '#8B5A3C', '#FFF0DC'], bands: 7 },
  saturn: { colors: ['#EBD3A4', '#9C7A44', '#FFF6DE'], bands: 4, ring: true, tilt: -20 },
  uranus: { colors: ['#A8ECEC', '#4E9FA8', '#E8FFFF'], bands: 2 },
  neptune: { colors: ['#5C7FE8', '#243F8F', '#C6D8FF'], bands: 3 },
  pluto: { colors: ['#DCC3A8', '#7A5C46', '#FFF3E2'], craters: 10, heart: true },
  sun: { colors: ['#FFD56A', '#C46A12', '#FFF6DA'], bands: 0, sun: true },
  moon: { colors: ['#D8DEEE', '#7C88A8', '#FFFFFF'], craters: 26 },
};

export function planetArt(slug, size = 600) {
  const cfg = PLANET_ART[slug] || PLANET_ART.earth;
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.34;
  const id = 'pl-' + slug;
  let extra = '';
  if (cfg.land) {
    extra = `<clipPath id="clip-${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
      <g clip-path="url(#clip-${id})" fill="#3E9B72" opacity=".9">
        <path d="M${cx - 122} ${cy - 60}c34-24 62-10 78 14 18 26-4 46-24 44-30-4-66-30-54-58z"/>
        <path d="M${cx + 30} ${cy + 10}c26-30 62-26 74 2 10 26-8 52-36 58-30 6-54-30-38-60z"/>
        <path d="M${cx - 20} ${cy + 92}c22-18 46-8 50 12 4 22-18 38-40 30-18-6-22-28-10-42z"/>
      </g>`;
  }
  if (cfg.sun) {
    extra = `<g opacity=".5">${Array.from({ length: 18 }, (_, i) => `<path d="M${cx} ${cy - r - 30}l10 30-10 30-10-30z" fill="#FFD56A" transform="rotate(${i * 20} ${cx} ${cy})" opacity=".35"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r * 1.5}" fill="url(#halo-${id})" opacity=".55"/>`;
  }
  if (cfg.heart) {
    extra += `<path d="M${cx - 60} ${cy + 20}c-10-40 40-60 60-24 20-36 70-16 60 24-10 38-60 62-60 62s-50-24-60-62z" fill="#F4E3CE" opacity=".85"/>`;
  }
  const [c0, c1, c2] = cfg.colors;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${slug} 插画">
    <defs>
      <radialGradient id="g-${id}" cx="34%" cy="30%" r="78%">
        <stop offset="0%" stop-color="${c2}"/><stop offset="52%" stop-color="${c0}"/><stop offset="100%" stop-color="${c1}"/>
      </radialGradient>
      <radialGradient id="halo-${id}" cx="50%" cy="50%" r="50%">
        <stop offset="55%" stop-color="${c0}" stop-opacity=".5"/><stop offset="100%" stop-color="${c0}" stop-opacity="0"/>
      </radialGradient>
      <filter id="blur-${id}"><feGaussianBlur stdDeviation="24"/></filter>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="${r * 1.5}" fill="${c0}" opacity=".16" filter="url(#blur-${id})"/>
    ${sphere({ id, cx, cy, r, colors: cfg.colors, bands: cfg.bands || 0, craters: cfg.craters || 0, ring: cfg.ring, tilt: cfg.tilt || 0, seed: hash(slug) })}
    ${extra}
    <ellipse cx="${cx - r * 0.28}" cy="${cy - r * 0.36}" rx="${r * 0.4}" ry="${r * 0.24}" fill="#fff" opacity=".1" transform="rotate(-30 ${cx - r * 0.28} ${cy - r * 0.36})"/>
  </svg>`;
}

/* ---------------- 工具插画 ---------------- */

export function toolArt(slug, color) {
  const w = 400;
  const h = 240;
  const id = 'tool-' + slug;
  let art = '';
  switch (slug) {
    case 'solar-system':
      art = `<circle cx="80" cy="120" r="34" fill="#FFD56A"/>
        <g fill="none" stroke="#C7D3EC" opacity=".4"><ellipse cx="80" cy="120" rx="70" ry="44"/><ellipse cx="80" cy="120" rx="110" ry="70"/><ellipse cx="80" cy="120" rx="150" ry="96"/></g>
        <circle cx="150" cy="100" r="7" fill="#B9A48E"/><circle cx="190" cy="146" r="9" fill="#E8B96A"/><circle cx="230" cy="96" r="10" fill="#3E8EDE"/><circle cx="270" cy="146" r="8" fill="#D25A3C"/><circle cx="310" cy="94" r="16" fill="#D9A57B"/><circle cx="345" cy="150" r="13" fill="#E3C58C"/>`;
      break;
    case 'universe-scale':
      art = `<g transform="translate(200 120)">
        <circle r="26" fill="#55C6D5" opacity=".8"/>
        <circle r="56" fill="none" stroke="#55C6D5" opacity=".5" stroke-dasharray="4 6"/>
        <circle r="92" fill="none" stroke="#55C6D5" opacity=".35" stroke-dasharray="4 6"/>
        <circle r="130" fill="none" stroke="#55C6D5" opacity=".2" stroke-dasharray="4 6"/>
        <circle r="168" fill="none" stroke="#55C6D5" opacity=".12" stroke-dasharray="4 6"/>
        <path d="M0-160v320M-160 0h320" stroke="#C7D3EC" opacity=".15"/>
      </g>`;
      break;
    case 'black-hole':
      art = `<g transform="translate(200 120)">
        <circle r="44" fill="#05070F"/><circle r="44" fill="none" stroke="#FFD56A" stroke-width="3"/>
        <ellipse rx="86" ry="20" fill="none" stroke="#7666C5" stroke-width="10" opacity=".8" transform="rotate(-12)"/>
        <ellipse rx="86" ry="20" fill="none" stroke="#FF9C65" stroke-width="3" transform="rotate(-12)"/>
        <path d="M-60-30C-20-62 24-62 60-30" stroke="#FFF6DA" stroke-width="2" fill="none" opacity=".7"/>
      </g>`;
      break;
    case 'rocket-lab':
      art = `<g transform="translate(200 118) rotate(12)">
        <path d="M0-80c24 22 36 52 36 88v18h-72v-18C-36-28-24-58 0-80z" fill="#F8FAFF"/>
        <circle cy="-24" r="12" fill="#263C73"/><circle cy="-24" r="6" fill="#55C6D5"/>
        <path d="M-36 26-60 54v16l24-14M36 26l24 28v16L36 56" fill="#FF9C65"/>
        <path d="M-10 58c0 34 3 56 10 70 7-14 10-36 10-70z" fill="#FFD56A"/>
        <path d="M-50 150h100" stroke="#C7D3EC" opacity=".3"/>
      </g>`;
      break;
    case 'moon-phases':
      art = `<g transform="translate(200 120)">
        <circle r="76" fill="none" stroke="#C7D3EC" opacity=".3"/>
        <circle cx="-76" cy="0" r="6" fill="#FFD56A"/><circle r="10" fill="#3E8EDE"/><circle cx="76" cy="0" r="34" fill="#F8FAFF"/>
        <path d="M76-34a34 34 0 0 1 0 68z" fill="#263C73" opacity=".85"/>
        <path d="M-76 0h-16M76 0h16" stroke="#C7D3EC" opacity=".4"/>
      </g>`;
      break;
    case 'planet-weight':
      art = `<g transform="translate(200 130)">
        <rect x="-70" y="-30" width="140" height="90" rx="18" fill="#F8FAFF"/>
        <rect x="-46" y="-6" width="92" height="38" rx="8" fill="#101B3C"/>
        <text x="0" y="20" fill="#55C6D5" font-family="monospace" font-size="22" text-anchor="middle">38%</text>
        <circle cx="0" cy="-56" r="16" fill="#9FB4D8"/>
        <path d="M-70-30h140" stroke="#C7D3EC" opacity=".5"/>
      </g>`;
      break;
    case 'star-life':
      art = `<g transform="translate(200 120)">
        <circle r="30" fill="#FFD56A"/><circle r="30" fill="none" stroke="#FF9C65" stroke-width="3" opacity=".6"/>
        ${Array.from({ length: 8 }, (_, i) => `<circle cx="${Math.cos((i * Math.PI) / 4) * (58 + i * 10)}" cy="${Math.sin((i * Math.PI) / 4) * (58 + i * 10)}" r="${2 + (i % 3)}" fill="#FFF6DA" opacity="${0.8 - i * 0.07}"/>`).join('')}
        <path d="M-120 0h60M60 0h60" stroke="#C7D3EC" opacity=".3" stroke-dasharray="4 8"/>
      </g>`;
      break;
    default:
      art = `<g transform="translate(200 120)">
        <circle r="60" fill="none" stroke="#C7D3EC" opacity=".3"/>
        <circle r="6" fill="#FFD56A"/><circle cx="60" cy="0" r="9" fill="#55C6D5"/>
        <path d="M0 0 48 28" stroke="#FFD56A" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="0" y="-76" fill="#C7D3EC" font-family="monospace" font-size="14" opacity=".7" text-anchor="middle">1 ly</text>
      </g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="工具示意图">
    <rect width="${w}" height="${h}" rx="20" fill="#101B3C"/>
    <defs><radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${color}" stop-opacity=".3"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#${id})"/>
    ${stars(w, h, hash(slug), 30, 0.5)}
    ${art}
  </svg>`;
}

/* ---------------- 探测器与航天任务 ---------------- */

export function probeArt(kind) {
  const w = 640;
  const h = 400;
  const common = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="航天器插画">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#080F26"/><stop offset="100%" stop-color="#1A2450"/></linearGradient>
      <radialGradient id="gl" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#55C6D5" stop-opacity=".4"/><stop offset="100%" stop-color="#55C6D5" stop-opacity="0"/></radialGradient>
      <filter id="b"><feGaussianBlur stdDeviation="18"/></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    ${stars(w, h, hash(kind), 70, 0.8)}
    ${inner}
  </svg>`;
  switch (kind) {
    case 'voyager':
      return common(`<ellipse cx="320" cy="200" rx="220" ry="120" fill="url(#gl)"/>
        <g transform="translate(320 200) rotate(-15)">
          <circle r="54" fill="#E9EEFB"/><circle r="54" fill="none" stroke="#9FB4D8" stroke-width="3"/>
          <circle r="30" fill="none" stroke="#C7D3EC" stroke-width="2" opacity=".6"/>
          <path d="M-54-20h-70M54-20h70M-54 0h-110M54 0h110M-54 20h-70M54 20h70" stroke="#FFD56A" stroke-width="3"/>
          <rect x="-20" y="-8" width="40" height="26" rx="4" fill="#C7D3EC"/>
          <path d="M0 54v70" stroke="#E9EEFB" stroke-width="4"/><circle cy="130" r="18" fill="#9FB4D8"/>
          <circle cy="130" r="26" fill="none" stroke="#FFD56A" opacity=".5"/>
        </g>`);
    case 'hubble':
      return common(`<ellipse cx="320" cy="200" rx="240" ry="120" fill="url(#gl)"/>
        <g transform="translate(320 200) rotate(-8)">
          <rect x="-100" y="-46" width="200" height="92" rx="16" fill="#E9EEFB"/>
          <rect x="-76" y="-30" width="152" height="60" rx="10" fill="#9FB4D8" opacity=".5"/>
          <circle cx="-40" cy="0" r="18" fill="#101B3C"/><circle cx="-40" cy="0" r="10" fill="#55C6D5"/>
          <path d="M-100 0h-90M100 0h90" stroke="#FFD56A" stroke-width="5"/>
          <path d="M-150 0 0 60 150 0 0-60z" fill="none" stroke="#C7D3EC" opacity=".5"/>
          <rect x="-30" y="-70" width="60" height="24" rx="6" fill="#C7D3EC"/>
        </g>`);
    case 'jwst':
      return common(`<ellipse cx="320" cy="200" rx="240" ry="140" fill="url(#gl)"/>
        <g transform="translate(320 196) rotate(-10)">
          ${Array.from({ length: 6 }, (_, i) => `<path d="M0 0l${(i - 2.5) * 42}-70h42z" fill="#FFD56A" opacity=".55"/>`).join('')}
          <circle r="56" fill="#FFD56A"/><circle r="56" fill="none" stroke="#FFF6DA" stroke-width="3"/>
          ${Array.from({ length: 18 }, (_, i) => `<path d="M0-56 8-6h-16z" fill="#D2A94A" transform="rotate(${i * 20})" opacity=".5"/>`).join('')}
          <path d="M0 40v80" stroke="#C7D3EC" stroke-width="4"/>
          <path d="M-50 120 0 160l50-40z" fill="none" stroke="#C7D3EC" stroke-width="2" opacity=".6"/>
          <rect x="-46" y="160" width="92" height="16" rx="6" fill="#9FB4D8"/>
        </g>`);
    case 'tianwen':
      return common(`<ellipse cx="330" cy="210" rx="230" ry="140" fill="url(#gl)"/>
        <circle cx="520" cy="300" r="84" fill="#C46A3C" opacity=".85"/>
        <g transform="translate(260 190) rotate(12)">
          <rect x="-46" y="-40" width="92" height="70" rx="10" fill="#E9EEFB"/>
          <path d="M-46-40 0-80l46 40z" fill="#C43B45"/>
          <rect x="-70" y="-10" width="32" height="14" rx="4" fill="#3E8EDE"/>
          <rect x="38" y="-10" width="32" height="14" rx="4" fill="#3E8EDE"/>
          <circle cx="0" cy="22" r="10" fill="#FFD56A"/>
          <path d="M0 30v56" stroke="#C7D3EC" stroke-width="3"/>
          <path d="M-30 86h60l-12 18h-36z" fill="#9FB4D8"/>
        </g>`);
    case 'chang-e':
      return common(`<ellipse cx="320" cy="220" rx="260" ry="130" fill="url(#gl)"/>
        <circle cx="320" cy="250" r="120" fill="#C7D3EC" opacity=".22"/>
        <circle cx="320" cy="250" r="120" fill="none" stroke="#C7D3EC" opacity=".3"/>
        <g transform="translate(320 160)">
          <path d="M-40 0h80l20 30H-60z" fill="#F8FAFF"/>
          <rect x="-50" y="-20" width="100" height="22" rx="6" fill="#E9EEFB"/>
          <path d="M-80-20h-30l10 40h30zM80-20h30l-10 40h-30z" fill="#3E8EDE" opacity=".8"/>
          <circle cx="0" cy="0" r="10" fill="#FFD56A"/>
        </g>`);
    case 'tiangong':
      return common(`<ellipse cx="320" cy="210" rx="280" ry="120" fill="url(#gl)"/>
        <g transform="translate(320 200)">
          <rect x="-56" y="-36" width="112" height="72" rx="18" fill="#E9EEFB"/>
          <rect x="-44" y="-22" width="34" height="20" rx="6" fill="#263C73"/>
          <path d="M-56 0h-70M56 0h70" stroke="#C7D3EC" stroke-width="14" stroke-linecap="round"/>
          <rect x="-150" y="-54" width="70" height="108" rx="6" fill="#3E8EDE" opacity=".9"/>
          <rect x="80" y="-54" width="70" height="108" rx="6" fill="#3E8EDE" opacity=".9"/>
          <path d="M-150-54v108M80-54v108" stroke="#263C73" stroke-width="3"/>
          <path d="M0 36v46" stroke="#FFD56A" stroke-width="4"/>
        </g>`);
    case 'beidou':
      return common(`<g transform="translate(320 200)">
        ${Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const x = Math.cos(a) * 160;
          const y = Math.sin(a) * 80;
          return `<line x1="0" y1="0" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}" stroke="#55C6D5" opacity=".25"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="7" fill="#FFD56A"/>`;
        }).join('')}
        <circle r="44" fill="#3E8EDE"/><circle r="26" fill="#55C6D5" opacity=".6"/>
        <path d="M-44 60h88" stroke="#C7D3EC" opacity=".3"/>
        <ellipse rx="210" ry="100" fill="none" stroke="#55C6D5" opacity=".2" stroke-dasharray="4 8"/>
      </g>`);
    case 'apollo':
      return common(`<circle cx="460" cy="280" r="160" fill="#C7D3EC" opacity=".16"/>
        <circle cx="460" cy="280" r="160" fill="none" stroke="#C7D3EC" opacity=".25"/>
        <g transform="translate(280 180) rotate(-18)">
          <path d="M0-54h72l26 34v54H-26V-20z" fill="#E9EEFB"/>
          <circle cx="10" cy="-8" r="10" fill="#55C6D5"/>
          <path d="M-26 20h-40v34h40z" fill="#9FB4D8"/>
          <path d="M98 20h34v34H98z" fill="#FF9C65"/>
        </g>
        <path d="M360 260c30 24 40 56 40 90" stroke="#C7D3EC" stroke-width="2" opacity=".35" fill="none" stroke-dasharray="4 8"/>`);
    case 'sputnik':
      return common(`<ellipse cx="320" cy="200" rx="230" ry="130" fill="url(#gl)"/>
        <g transform="translate(320 200)">
          <circle r="46" fill="#E9EEFB"/><circle r="46" fill="none" stroke="#C7D3EC" stroke-width="2"/>
          ${Array.from({ length: 4 }, (_, i) => `<path d="M${Math.cos((i * Math.PI) / 2) * 46} ${Math.sin((i * Math.PI) / 2) * 46}l${Math.cos((i * Math.PI) / 2 + 0.5) * 90} ${Math.sin((i * Math.PI) / 2 + 0.5) * 90}" stroke="#C7D3EC" stroke-width="2" opacity=".7"/>`).join('')}
          <circle r="60" fill="none" stroke="#FFD56A" opacity=".3" stroke-dasharray="4 8"/>
        </g>
        <path d="M80 300c120-80 240-100 480-60" stroke="#FFD56A" stroke-width="1.6" opacity=".25" fill="none" stroke-dasharray="5 9"/>`);
    case 'iss':
      return common(`<ellipse cx="320" cy="200" rx="280" ry="120" fill="url(#gl)"/>
        <g transform="translate(320 200) scale(.92)">
          <rect x="-46" y="-40" width="92" height="80" rx="14" fill="#F8FAFF"/>
          <rect x="-32" y="-26" width="30" height="20" rx="4" fill="#263C73"/>
          <path d="M-46 0h-60M46 0h60" stroke="#C7D3EC" stroke-width="12"/>
          <rect x="-190" y="-74" width="70" height="148" rx="4" fill="#3E8EDE" opacity=".85"/>
          <rect x="120" y="-74" width="70" height="148" rx="4" fill="#3E8EDE" opacity=".85"/>
          <path d="M-190-74v148M120-74v148" stroke="#263C73" stroke-width="3"/>
          <circle cx="0" cy="0" r="16" fill="#FFD56A" opacity=".5"/>
        </g>`);
    case 'rover':
      return common(`<circle cx="320" cy="330" r="200" fill="#C46A3C" opacity=".18"/>
        <g transform="translate(320 240)">
          <rect x="-80" y="-20" width="160" height="56" rx="14" fill="#E9EEFB"/>
          <rect x="-60" y="-4" width="70" height="24" rx="6" fill="#263C73"/>
          <circle cx="-56" cy="52" r="22" fill="#9FB4D8"/><circle cx="0" cy="52" r="22" fill="#9FB4D8"/><circle cx="56" cy="52" r="22" fill="#9FB4D8"/>
          <path d="M-40-20v-40h24v40M40-20v-34h20" stroke="#C7D3EC" stroke-width="4" fill="none"/>
          <circle cx="58" cy="-58" r="8" fill="#55C6D5"/>
          <path d="M80-46l44 22" stroke="#FFD56A" stroke-width="2"/>
        </g>`);
    default:
      return common(`<circle cx="320" cy="200" r="80" fill="#E9EEFB" opacity=".5"/>`);
  }
}

/* ---------------- 首页 Hero ---------------- */

export function heroArt() {
  const w = 1440;
  const h = 900;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="漂浮在宇宙中的小小宇航员、机器人伙伴与行星">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#070D20"/><stop offset="46%" stop-color="#101B3C"/><stop offset="100%" stop-color="#1B2350"/>
      </linearGradient>
      <radialGradient id="neb1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7666C5" stop-opacity=".55"/><stop offset="70%" stop-color="#7666C5" stop-opacity=".12"/><stop offset="100%" stop-color="#7666C5" stop-opacity="0"/></radialGradient>
      <radialGradient id="neb2" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#55C6D5" stop-opacity=".4"/><stop offset="100%" stop-color="#55C6D5" stop-opacity="0"/></radialGradient>
      <radialGradient id="earth" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#8FE0F0"/><stop offset="42%" stop-color="#3E8EDE"/><stop offset="100%" stop-color="#123367"/></radialGradient>
      <radialGradient id="jup" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#FFF0DC"/><stop offset="50%" stop-color="#D9A57B"/><stop offset="100%" stop-color="#7C4A30"/></radialGradient>
      <radialGradient id="sat" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#FFF6DE"/><stop offset="55%" stop-color="#E3C58C"/><stop offset="100%" stop-color="#8A6A38"/></radialGradient>
      <radialGradient id="mars" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#F2C0A8"/><stop offset="55%" stop-color="#D25A3C"/><stop offset="100%" stop-color="#6E2414"/></radialGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="20"/></filter>
      <filter id="tiny"><feGaussianBlur stdDeviation="3"/></filter>
      <static>
      </static>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <ellipse cx="880" cy="330" rx="520" ry="380" fill="url(#neb1)"/>
    <ellipse cx="1180" cy="700" rx="420" ry="300" fill="url(#neb2)"/>
    <path d="M-40 620C260 500 520 520 760 610s460 60 740-40" stroke="#7666C5" stroke-width="2" opacity=".18" fill="none"/>
    ${stars(w, h, 42, 220, 1)}
    <g opacity=".9">
      ${Array.from({ length: 7 }, (_, i) => `<circle cx="${120 + i * 70}" cy="${180 + (i % 3) * 60}" r="${1.4 + (i % 3)}" fill="#fff"/>`).join('')}
      <circle cx="1060" cy="160" r="4" fill="#FFD56A"><animate attributeName="opacity" values="1;.3;1" dur="3.2s" repeatCount="indefinite"/></circle>
    </g>
    <!-- 土星 -->
    <g transform="translate(1130 210) rotate(-16)">
      <circle r="120" fill="url(#sat)"/>
      <ellipse rx="230" ry="54" fill="none" stroke="#F3DFB6" stroke-width="16" opacity=".75"/>
      <ellipse rx="196" ry="42" fill="none" stroke="#C9A870" stroke-width="5" opacity=".6"/>
      <ellipse cx="-38" cy="-40" rx="58" ry="40" fill="#fff" opacity=".12" transform="rotate(-28 -38 -40)"/>
    </g>
    <!-- 木星 -->
    <g transform="translate(1340 470)">
      <circle r="86" fill="url(#jup)"/>
      ${Array.from({ length: 5 }, (_, i) => `<ellipse cy="${-52 + i * 26}" rx="${Math.sqrt(Math.max(0, 86 * 86 - (-52 + i * 26) ** 2))}" ry="9" fill="#8B5A3C" opacity=".35"/>`).join('')}
      <ellipse cx="24" cy="26" rx="26" ry="14" fill="#C46A3C" opacity=".55"/>
    </g>
    <!-- 火星 -->
    <g transform="translate(1010 760)"><circle r="34" fill="url(#mars)"/><circle cx="-10" cy="-8" r="7" fill="#6E2414" opacity=".3"/><circle cx="8" cy="10" r="5" fill="#6E2414" opacity=".3"/></g>
    <!-- 地球 -->
    <g transform="translate(1140 700)">
      <circle r="196" fill="url(#earth)"/>
      <clipPath id="eh"><circle r="196"/></clipPath>
      <g clip-path="url(#eh)">
        <path d="M-190-40c60-40 110-10 130 30 24 46-16 86-58 78-46-8-96-56-72-108z" fill="#3E9B72" opacity=".85"/>
        <path d="M20 60c46-52 118-40 138 8 18 44-24 92-74 96-52 4-88-60-64-104z" fill="#3E9B72" opacity=".8"/>
        <path d="M-150 120c30-26 66-16 76 12 10 30-22 56-52 46-28-8-38-38-24-58z" fill="#3E9B72" opacity=".75"/>
        <ellipse cx="60" cy="-120" rx="150" ry="46" fill="#fff" opacity=".22"/>
        <ellipse cx="10" cy="150" rx="180" ry="36" fill="#fff" opacity=".14"/>
      </g>
      <circle r="196" fill="none" stroke="#9FE6FF" stroke-width="3" opacity=".35"/>
      <ellipse cx="-60" cy="-70" rx="80" ry="50" fill="#fff" opacity=".12" transform="rotate(-30 -60 -70)"/>
      <circle r="210" fill="none" stroke="#55C6D5" stroke-width="1.4" opacity=".25"/>
    </g>
    <!-- 月亮 -->
    <g transform="translate(760 690)"><circle r="42" fill="#D8DEEE"/><circle cx="-12" cy="-8" r="9" fill="#9AA6C0" opacity=".5"/><circle cx="10" cy="12" r="6" fill="#9AA6C0" opacity=".5"/><circle cx="16" cy="-14" r="4" fill="#9AA6C0" opacity=".5"/></g>
    <!-- 小宇航员 -->
    <g transform="translate(780 705) scale(1.85) rotate(-6)">
      <circle cx="0" cy="0" r="120" fill="#55C6D5" opacity=".08"/>
      <path d="M-24 60c-8 26-14 48-10 66 6 20 20 24 32 16 8-6 10-20 8-38l-6-44z" fill="#E9EEFB"/>
      <path d="M14 58c4 26 12 46 24 60 12-6 18-20 16-38l-14-24z" fill="#DCE4F6"/>
      <path d="M-38 62c-10 20-20 36-34 48 12 8 24 6 32-2l14-30z" fill="#F8FAFF"/>
      <path d="M36 62c8 18 18 32 34 42 4-14 0-26-8-36l-14-20z" fill="#F8FAFF"/>
      <rect x="-52" y="-30" width="104" height="104" rx="38" fill="#F8FAFF"/>
      <rect x="-36" y="-4" width="72" height="52" rx="18" fill="#9FB4D8" opacity=".45"/>
      <circle cx="34" cy="18" r="8" fill="#FF9C65"/>
      <rect x="-14" y="-6" width="30" height="20" rx="6" fill="#C7D3EC" opacity=".8"/>
      <circle cx="0" cy="-64" r="46" fill="#F8FAFF"/>
      <path d="M-32-70a34 30 0 0 1 62-12c10 18 6 38-8 46-10 6-22 6-30 2 8-8 12-18 12-26 0-10-6-18-16-22z" fill="#263C73"/>
      <path d="M-30-78a46 46 0 0 1 66 6" fill="none" stroke="#FFD56A" stroke-width="5"/>
      <rect x="-52" y="-4" width="16" height="40" rx="8" fill="#FF9C65"/>
      <rect x="36" y="-4" width="16" height="40" rx="8" fill="#FF9C65"/>
      <circle cx="-44" cy="60" r="8" fill="#55C6D5" opacity=".8"/>
      <circle cx="44" cy="62" r="6" fill="#FFD56A" opacity=".8"/>
      <path d="M-52 30c-40 10-70 26-90 50" stroke="#9FB4D8" stroke-width="4" fill="none" opacity=".4"/>
    </g>
    <!-- 机器人 -->
    <g transform="translate(884 486) scale(1.28)">
      <ellipse cy="52" rx="44" ry="8" fill="#55C6D5" opacity=".12"/>
      <line x1="0" y1="-46" x2="0" y2="-32" stroke="#9FB4D8" stroke-width="4"/>
      <circle cy="-50" r="6" fill="#FFD56A"/>
      <rect x="-28" y="-30" width="56" height="44" rx="14" fill="#F8FAFF"/>
      <rect x="-20" y="-22" width="40" height="22" rx="8" fill="#101B3C"/>
      <circle cx="-8" cy="-11" r="4" fill="#55C6D5"/><circle cx="8" cy="-11" r="4" fill="#55C6D5"/>
      <rect x="-22" y="18" width="44" height="26" rx="9" fill="#E9EEFB"/>
      <circle cy="30" r="6" fill="#7666C5" opacity=".7"/>
      <rect x="-38" y="20" width="10" height="22" rx="5" fill="#C7D3EC"/>
      <rect x="28" y="20" width="10" height="22" rx="5" fill="#C7D3EC"/>
    </g>
    <!-- 星星伙伴 -->
    <g transform="translate(645 262) scale(0.95)">
      <path d="M0-46 12-14 46-12 20 8 28 42 0 24 -28 42 -20 8 -46-12 -12-14z" fill="#FFD56A"/>
      <circle cx="-9" cy="-4" r="4" fill="#101B3C"/><circle cx="9" cy="-4" r="4" fill="#101B3C"/>
      <path d="M-8 10c4 4 12 4 16 0" stroke="#101B3C" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <!-- 光带 -->
    <path d="M0 820c280-120 560-120 820-40s440 80 620 20" stroke="#55C6D5" stroke-width="2" opacity=".18" fill="none"/>
  </svg>`;
}

/* ---------------- 角色 ---------------- */

export function characterArt(kind) {
  const size = 360;
  let inner = '';
  if (kind === 'astronaut') {
    inner = astronaut(180, 170, 1.9);
  } else if (kind === 'robot') {
    inner = robot(180, 200, 2.1);
  } else if (kind === 'star') {
    inner = `<g transform="translate(180 180) scale(2.4)">
      <path d="M0-40 10-12 40-10 18 6 24 36 0 20 -24 36 -18 6 -40-10 -10-12z" fill="#FFD56A"/>
      <circle cx="-8" cy="-3" r="3.4" fill="#101B3C"/><circle cx="8" cy="-3" r="3.4" fill="#101B3C"/>
      <path d="M-7 9c3 3 11 3 14 0" stroke="#101B3C" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M40-30 46-18 58-12 46-6 40 6 34-6 22-12 34-18z" fill="#FFF6DA" opacity=".9"/>
    </g>`;
  } else {
    inner = astronaut(180, 170, 1.6);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="SpaceWonder 角色插画">
    <defs><radialGradient id="c-${kind}" cx="50%" cy="46%" r="55%"><stop offset="0%" stop-color="#7666C5" stop-opacity=".3"/><stop offset="100%" stop-color="#7666C5" stop-opacity="0"/></radialGradient></defs>
    <rect width="${size}" height="${size}" rx="36" fill="#101B3C"/>
    ${stars(size, size, hash(kind), 40, 0.6)}
    <circle cx="180" cy="170" r="150" fill="url(#c-${kind})"/>
    ${inner}
  </svg>`;
}

/** 文章头图：根据专题色调生成的知识卡片插画 */
export function articleArt(slug, topicSlug, title) {
  const [c0, , c2] = TONES[topicSlug] || ['#7666C5', '#263C73', '#F8FAFF'];
  const w = 800;
  const h = 420;
  const seed = hash(slug);
  const motif =
    topicSlug === 'black-holes'
      ? `<circle cx="600" cy="210" r="90" fill="#05070F"/><circle cx="600" cy="210" r="90" fill="none" stroke="#FFD56A" stroke-width="3"/><ellipse cx="600" cy="210" rx="150" ry="30" fill="none" stroke="${c0}" stroke-width="12" opacity=".8" transform="rotate(-12 600 210)"/>`
      : topicSlug === 'galaxies'
        ? `<g transform="translate(590 210) rotate(-20)"><ellipse rx="130" ry="54" fill="none" stroke="${c2}" stroke-width="6" opacity=".6"/><ellipse rx="90" ry="32" fill="none" stroke="${c0}" stroke-width="4" opacity=".6"/><circle r="18" fill="#FFF6DA"/></g>`
        : topicSlug === 'solar-system'
          ? `<circle cx="600" cy="210" r="80" fill="#FFD56A" opacity=".9"/><ellipse cx="600" cy="210" rx="150" ry="66" fill="none" stroke="${c2}" stroke-width="2" opacity=".4"/><circle cx="680" cy="140" r="12" fill="${c0}"/><circle cx="520" cy="280" r="9" fill="${c2}"/>`
          : `<g transform="translate(590 210)"><circle r="86" fill="url(#a-${seed})"/><ellipse r="0" rx="120" ry="40" fill="none" stroke="${c2}" stroke-width="2" opacity=".3"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title.replace(/"/g, '')} 配图">
    <defs>
      <linearGradient id="asky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#080F26"/><stop offset="100%" stop-color="#16204A"/></linearGradient>
      <radialGradient id="a-${seed}" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="${c2}"/><stop offset="55%" stop-color="${c0}"/><stop offset="100%" stop-color="#101B3C"/></radialGradient>
      <radialGradient id="an-${seed}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${c0}" stop-opacity=".4"/><stop offset="100%" stop-color="${c0}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#asky)"/>
    <ellipse cx="620" cy="200" rx="240" ry="180" fill="url(#an-${seed})"/>
    ${stars(w, h, seed, 70, 0.7)}
    ${motif}
    <g opacity=".9">
      <path d="M60 300h180M60 320h120" stroke="${c2}" stroke-width="2" opacity=".25"/>
      <circle cx="60" cy="260" r="5" fill="${c0}"/>
    </g>
  </svg>`;
}
