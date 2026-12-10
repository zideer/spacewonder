/**
 * 生成全部本地 SVG 视觉素材，并写入图片来源记录。
 * 所有插画均为本站程序化原创，不使用任何远程图片。
 */
import { mkdirSync, writeFileSync, readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { topics } from '../src/data/topics.js';
import { planets, dwarfs, sun } from '../src/data/planets.js';
import { tools } from '../src/data/tools.js';
import { topicCover, planetArt, toolArt, probeArt, heroArt, characterArt, articleArt } from './lib/art.mjs';

const root = process.cwd();
const outRoot = resolve(root, 'public/assets/images');
const records = [];

function write(rel, content, meta = {}) {
  const full = resolve(outRoot, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  records.push({
    file: `assets/images/${rel}`,
    source: meta.source || 'SpaceWonder 原创程序化 SVG 插画',
    original: meta.original || '由 scripts/generate-images.mjs 依据公开天文资料绘制',
    license: '本站原创，CC BY 4.0（转载需署名 SpaceWonder）',
    credit: 'SpaceWonder',
    aiOriginal: true,
    usage: meta.usage || '站点视觉插画',
    note: meta.note || '示意图，非真实照片；比例经过艺术化处理，不代表真实尺度。',
  });
}

// 品牌标志
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="奇妙宇宙探索馆标志">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#263C73"/><stop offset="100%" stop-color="#0B1330"/></linearGradient>
    <linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFD56A"/><stop offset="100%" stop-color="#FF9C65"/></linearGradient>
  </defs>
  <rect width="64" height="64" rx="18" fill="url(#bg)"/>
  <circle cx="47" cy="16" r="1.6" fill="#F8FAFF" opacity=".8"/>
  <circle cx="14" cy="22" r="1.2" fill="#55C6D5" opacity=".9"/>
  <circle cx="50" cy="48" r="1.3" fill="#F8FAFF" opacity=".7"/>
  <circle cx="26" cy="32" r="9" fill="#55C6D5"/>
  <path d="M17 32c0-6 4-11 9-11s9 4 9 11-4 13-9 13-9-7-9-13z" fill="#3E8EDE" opacity=".9"/>
  <ellipse cx="26" cy="33" rx="19" ry="7" fill="none" stroke="url(#or)" stroke-width="2.6" transform="rotate(-22 26 33)"/>
  <path d="M44 27l2.2 5.2 5.6.6-4.2 3.8 1.2 5.5-4.8-2.9-4.8 2.9 1.2-5.5-4.2-3.8 5.6-.6z" fill="#FFD56A"/>
</svg>`;
write('brand/logo.svg', logo, { usage: '页头、页脚、网站图标' });

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#101B3C"/><circle cx="27" cy="33" r="11" fill="#55C6D5"/><ellipse cx="27" cy="33" rx="22" ry="8" fill="none" stroke="#FFD56A" stroke-width="3" transform="rotate(-20 27 33)"/><circle cx="48" cy="15" r="3" fill="#FFD56A"/><circle cx="15" cy="18" r="1.6" fill="#F8FAFF"/></svg>`;
mkdirSync(resolve(root, 'public'), { recursive: true });
writeFileSync(resolve(root, 'public/favicon.svg'), favicon, 'utf8');

// 首页 Hero
write('hero/hero-space.svg', heroArt(), { usage: '首页 Hero 主视觉' });

// 专题封面
for (const t of topics) {
  write(`topics/${t.slug}.svg`, topicCover(t.slug), { usage: `专题「${t.name}」封面` });
}

// 天体
for (const p of [...planets, ...dwarfs, sun]) {
  write(`planets/${p.slug}.svg`, planetArt(p.slug, 640), { usage: `天体「${p.name}」插画` });
}
write('planets/moon.svg', planetArt('moon', 640), { usage: '月球插画' });

// 工具
for (const t of tools) {
  const colorMap = { sun: '#FFD56A', universe: '#55C6D5', galaxy: '#7666C5', rocket: '#FF9C65', earth: '#3E8EDE', star: '#C9A227' };
  write(`tools/${t.slug}.svg`, toolArt(t.slug, colorMap[t.accent] || '#55C6D5'), { usage: `工具「${t.title}」入口插画` });
}

// 角色
for (const kind of ['astronaut', 'robot', 'star']) {
  write(`characters/${kind}.svg`, characterArt(kind), { usage: `品牌角色：${kind}` });
}

// 探测器与任务
const probes = {
  voyager: '旅行者号',
  hubble: '哈勃空间望远镜',
  jwst: '詹姆斯·韦布空间望远镜',
  tianwen: '天问一号',
  'chang-e': '嫦娥探测器',
  tiangong: '天宫空间站',
  beidou: '北斗卫星',
  apollo: '阿波罗登月舱',
  sputnik: '斯普特尼克 1 号',
  iss: '国际空间站',
  rover: '火星车',
};
for (const [slug, name] of Object.entries(probes)) {
  write(`probes/${slug}.svg`, probeArt(slug), { usage: `航天器「${name}」插画` });
}

// 文章头图（读取文章数据，若尚未生成则跳过）
const artDir = resolve(root, 'src/data/articles');
if (existsSync(artDir)) {
  for (const f of readdirSync(artDir).filter((x) => x.endsWith('.json'))) {
    let list;
    try {
      list = JSON.parse(readFileSync(resolve(artDir, f), 'utf8'));
    } catch {
      continue;
    }
    for (const a of list) {
      write(`articles/${a.slug}.svg`, articleArt(a.slug, a.topic, a.title), { usage: `文章「${a.title}」头图` });
    }
  }
}

// 图片授权与来源记录
const manifest = {
  generatedAt: new Date().toISOString().slice(0, 10),
  policy:
    '本站所有图片均为本地文件，无远程图片依赖。插画为程序化原创 SVG，依据 NASA、ESA、IAU、中国国家航天局公开资料绘制，属于示意图，不是真实照片，也不冒充真实天文摄影。',
  total: records.length,
  images: records,
};
writeFileSync(resolve(root, 'src/data/image-sources.json'), JSON.stringify(manifest, null, 2), 'utf8');

console.log(`[art] 生成 ${records.length} 张本地 SVG 插画 → public/assets/images`);
