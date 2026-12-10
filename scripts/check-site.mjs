/**
 * 构建产物自检：内部链接、资源、图片、meta、标题层级
 * 用法：node scripts/check-site.mjs
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, relative, sep } from 'node:path';

const root = process.cwd();
const dist = resolve(root, 'dist');
const BASE = '/spacewonder/';

if (!existsSync(dist)) {
  console.error('未找到 dist，请先运行 npm run build');
  process.exit(1);
}

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const problems = [];
const checked = new Set();

function toDisk(urlPath) {
  let p = urlPath.split('#')[0].split('?')[0];
  if (!p.startsWith(BASE)) return null;
  p = p.slice(BASE.length);
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return resolve(dist, p);
}

for (const file of htmlFiles) {
  const rel = relative(dist, file).split(sep).join('/');
  const html = readFileSync(file, 'utf8');

  if (!/<title>[^<]{8,}<\/title>/.test(html)) problems.push(`${rel}: 缺少有效 title`);
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) problems.push(`${rel}: 缺少有效 description`);

  const attrs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const a of attrs) {
    if (!a || a.startsWith('#') || a.startsWith('https://') || a.startsWith('http://') || a.startsWith('mailto:') || a.startsWith('data:')) continue;
    if (a.startsWith('/spacewonder/')) {
      const disk = toDisk(a);
      if (disk && !checked.has(disk)) {
        checked.add(disk);
        if (!existsSync(disk)) problems.push(`${rel}: 链接/资源不存在 → ${a}`);
      }
    } else if (a.startsWith('/assets/') || a.startsWith('/src/')) {
      problems.push(`${rel}: 资源未加 base 前缀 → ${a}`);
    }
  }

  for (const m of html.matchAll(/<img\b([^>]*)>/g)) {
    if (!/\balt=/.test(m[1])) problems.push(`${rel}: <img> 缺少 alt`);
  }

  // 标题层级：恰好一个 h1
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${rel}: h1 数量为 ${h1}`);

  // 禁止远程图片
  if (/<img[^>]+src="https?:\/\//.test(html)) problems.push(`${rel}: 使用了远程图片`);
}

// 图片文件检查
const images = files.filter((f) => f.endsWith('.svg'));
for (const img of images) {
  const text = readFileSync(img, 'utf8');
  if (statSync(img).size < 80) problems.push(`图片过小：${relative(dist, img)}`);
  if (!text.trim().startsWith('<svg') && !text.trim().startsWith('<?xml')) problems.push(`SVG 格式异常：${relative(dist, img)}`);
  if (/<script/i.test(text)) problems.push(`SVG 含脚本：${relative(dist, img)}`);
}

// 搜索索引
const idxPath = resolve(dist, 'search-index.json');
if (!existsSync(idxPath)) problems.push('缺少 search-index.json');
else {
  const idx = JSON.parse(readFileSync(idxPath, 'utf8'));
  if (!Array.isArray(idx) || idx.length < 100) problems.push(`搜索索引条数异常：${idx?.length}`);
  for (const row of idx) {
    if (!row.url || !row.url.startsWith(BASE)) problems.push(`搜索索引 URL 异常：${row.url}`);
  }
}

// sitemap
const sitemap = resolve(dist, 'sitemap.xml');
if (!existsSync(sitemap)) problems.push('缺少 sitemap.xml');
else {
  const xml = readFileSync(sitemap, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length < htmlFiles.length) problems.push(`sitemap 条目少于页面数：${locs.length} < ${htmlFiles.length}`);
  for (const loc of locs) {
    const path = loc.replace('https://zideer.github.io', '');
    const disk = toDisk(path);
    if (!disk || !existsSync(disk)) problems.push(`sitemap 指向不存在的页面：${loc}`);
  }
}

console.log(`检查 ${htmlFiles.length} 个 HTML、${images.length} 个 SVG、${checked.size} 个内部链接。`);
if (problems.length) {
  console.error(`发现 ${problems.length} 个问题：`);
  problems.slice(0, 60).forEach((p) => console.error(' - ' + p));
  process.exit(1);
}
console.log('全部通过：无死链、无远程图片、meta 与 alt 完整。');
