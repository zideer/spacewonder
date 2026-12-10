/**
 * SpaceWonder 静态多页面生成器
 * 用法：node scripts/generate-pages.mjs --base=/spacewonder/
 */
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { setBase, getBase, SITE, url, topics, planets, dwarfs, sun, moon, tools, allArticles, articleStats, topicBySlug } from './lib/site.mjs';
import { homePage } from './lib/pages-home.mjs';
import { topicPage, topicsIndexPage } from './lib/pages-topics.mjs';
import { planetPage, planetsIndexPage } from './lib/pages-planets.mjs';
import { articlePage, articlesIndexPage } from './lib/pages-articles.mjs';
import { toolPage, toolsIndexPage } from './lib/pages-tools.mjs';
import {
  challengesPage,
  missionsPage,
  astronomyGuidePage,
  scientistsPage,
  logPage,
  searchPage,
  aboutPage,
  parentsPage,
  notFoundPage,
} from './lib/pages-misc.mjs';

const args = process.argv.slice(2);
const baseArg = args.find((a) => a.startsWith('--base='));
let baseValue = baseArg ? baseArg.split('=')[1] : '/';
// Git Bash 在 Windows 上可能把 /spacewonder/ 转成 C:/... 路径，这里做归一化
if (/^[A-Za-z]:[\\/]/.test(baseValue)) {
  baseValue = '/' + baseValue.split(/[\\/]/).filter(Boolean).pop() + '/';
}
setBase(baseValue);

const root = process.cwd();

const pages = [];

function emit(path, html) {
  const full = path === '' || path.endsWith('/') ? resolve(root, path, 'index.html') : resolve(root, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html, 'utf8');
  pages.push(path);
}

// 清理上一次生成的页面，避免文章删除后残留
for (const p of ['index.html', '404.html', 'topics', 'planets', 'articles', 'tools', 'challenges', 'missions', 'astronomy-guide', 'scientists', 'exploration-log', 'search', 'about', 'for-parents']) {
  rmSync(resolve(root, p), { recursive: true, force: true });
}

// 首页
emit('', homePage());

// 专题
emit('topics/', topicsIndexPage());
for (const t of topics) emit(`topics/${t.slug}/`, topicPage(t));

// 天体
emit('planets/', planetsIndexPage());
for (const p of [...planets, sun, moon, ...dwarfs]) emit(`planets/${p.slug}/`, planetPage(p));

// 文章
emit('articles/', articlesIndexPage());
for (const a of allArticles) emit(`articles/${a.slug}/`, articlePage(a));

// 工具
emit('tools/', toolsIndexPage());
for (const t of tools) emit(`tools/${t.slug}/`, toolPage(t));

// 其它
emit('challenges/', challengesPage());
emit('missions/', missionsPage());
emit('astronomy-guide/', astronomyGuidePage());
emit('scientists/', scientistsPage());
emit('exploration-log/', logPage());
emit('search/', searchPage());
emit('about/', aboutPage());
emit('for-parents/', parentsPage());
emit('404.html', notFoundPage());

// 搜索索引
const index = [];
for (const t of topics) {
  index.push({
    type: '专题',
    title: t.name,
    sub: `${t.tagline} · ${t.grades}`,
    url: url(`topics/${t.slug}/`),
    keywords: [t.name, t.shortName, t.description, ...t.concepts, ...t.questions].join(' '),
  });
}
for (const p of [...planets, sun, moon, ...dwarfs]) {
  index.push({
    type: '天体',
    title: p.name,
    sub: `${p.en} · ${p.type}`,
    url: url(`planets/${p.slug}/`),
    keywords: [p.name, p.en, p.type, p.tagline, ...(p.features || []), ...(p.facts || [])].join(' '),
  });
}
for (const a of allArticles) {
  index.push({
    type: '文章',
    title: a.title,
    sub: `${topicBySlug(a.topic).shortName} · ${a.grade} · ${a.minutes} 分钟`,
    url: url(`articles/${a.slug}/`),
    keywords: a.searchText,
  });
}
for (const t of tools) {
  index.push({ type: '工具', title: t.title, sub: t.tags.join(' · '), url: url(`tools/${t.slug}/`), keywords: `${t.title} ${t.desc} ${t.tags.join(' ')}` });
}
for (const [name, path] of [
  ['宇宙挑战', 'challenges/'],
  ['航天任务时间线', 'missions/'],
  ['观星入门指南', 'astronomy-guide/'],
  ['科学家故事', 'scientists/'],
  ['我的探索日志', 'exploration-log/'],
  ['关于本站', 'about/'],
  ['家长与教师指南', 'for-parents/'],
]) {
  index.push({ type: '页面', title: name, sub: '奇妙宇宙探索馆', url: url(path), keywords: name });
}
mkdirSync(resolve(root, 'public'), { recursive: true });
writeFileSync(resolve(root, 'public/search-index.json'), JSON.stringify(index), 'utf8');

// 站点地图
const base = getBase();
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => {
    const loc = `${SITE.origin}${p}`;
    const priority = p === '' ? '1.0' : p.endsWith('/') ? '0.8' : '0.4';
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join('\n')}
</urlset>
`;
writeFileSync(resolve(root, 'public/sitemap.xml'), sitemap, 'utf8');
writeFileSync(
  resolve(root, 'public/robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}sitemap.xml\n`,
  'utf8'
);

console.log(`[pages] base=${base} 生成 ${pages.length} 个页面，${allArticles.length} 篇文章，搜索索引 ${index.length} 条`);
