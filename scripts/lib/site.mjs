/**
 * SpaceWonder 站点外壳：<head>、导航、页脚、搜索层与通用卡片。
 */
import { topics, topicBySlug } from '../../src/data/topics.js';
import { planets, dwarfs, sun, moon } from '../../src/data/planets.js';
import { tools } from '../../src/data/tools.js';
import { allArticles, articlesByTopic, articleStats } from './articles.mjs';
import { icon } from './icons.mjs';

export const SITE = {
  name: 'SpaceWonder',
  cn: '奇妙宇宙探索馆',
  slogan: '从地球出发，探索无限宇宙。',
  sloganEn: 'Explore the Universe. Discover the Unknown.',
  origin: 'https://zideer.github.io/spacewonder/',
  repo: 'https://github.com/zideer/spacewonder',
  desc:
    '奇妙宇宙探索馆是面向中国小学 1—6 年级学生的中文宇宙探索网站：12 大专题、100 多篇科学文章、8 个互动模拟器，带你从地球出发，认识月球、太阳系、恒星、星系、黑洞与中国航天。',
  heroImage: '/assets/images/hero/hero-space.svg',
  year: 2026,
};

let BASE = '/';

export function setBase(v) {
  if (!v) return;
  BASE = v.endsWith('/') ? v : v + '/';
}

export function getBase() {
  return BASE;
}

/** 页面链接（手动补 base，Vite 不会改写 a[href]） */
export function url(path = '') {
  return BASE + String(path).replace(/^\/+/, '');
}

export function absolute(p = '') {
  return SITE.origin + String(p).replace(/^\/+/, '');
}

/* ---------------- 文本工具 ---------------- */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ESC[c]);
}

export function topicStyle(t) {
  return `--tone:${t.color};--tone-deep:${t.colorDeep};--tone-soft:${t.colorSoft}`;
}

export const DIFF_LABEL = { 1: '低年级', 2: '中年级', 3: '高年级' };

/* ---------------- 导航 ---------------- */

const MAIN_NAV = [
  { label: '首页', href: '', section: 'home' },
  { label: '探索专题', href: 'topics/earth-moon/', section: 'topics', menu: 'topics' },
  { label: '太阳系', href: 'planets/earth/', section: 'planets', menu: 'planets' },
  { label: '中国航天', href: 'topics/china-space/', section: 'china' },
  { label: '太空探测', href: 'topics/space-probes/', section: 'probes', optional: true },
  { label: '天文观测', href: 'topics/astronomy/', section: 'astronomy', optional: true },
  { label: '宇宙挑战', href: 'challenges/', section: 'challenges' },
];

function navPanelTopics() {
  return `<div class="nav-panel" id="nav-topics">
    <p class="nav-panel__title">十二大宇宙探索专题</p>
    <div class="nav-panel__grid">
      ${topics
        .map(
          (t) => `<a class="nav-panel__link" href="${url(`topics/${t.slug}/`)}" style="--tone:${t.color}">
        <span class="nav-panel__dot">${icon(t.icon, { size: 17 })}</span>
        <span><span class="nav-panel__label">${esc(t.name)}</span><span class="nav-panel__hint">${esc(t.navHint)}</span></span>
      </a>`
        )
        .join('\n      ')}
    </div>
  </div>`;
}

function navPanelPlanets() {
  const list = [...planets, sun, ...dwarfs];
  return `<div class="nav-panel" id="nav-planets">
    <p class="nav-panel__title">太阳系天体</p>
    <div class="nav-panel__grid">
      ${list
        .map(
          (p) => `<a class="nav-panel__link" href="${url(`planets/${p.slug}/`)}" style="--tone:${p.color || '#FFD56A'}">
        <span class="nav-panel__dot">${icon(p.slug === 'sun' ? 'sun' : p.slug === 'moon' ? 'moon' : 'planet', { size: 17 })}</span>
        <span><span class="nav-panel__label">${esc(p.name)}</span><span class="nav-panel__hint">${esc(p.type || '卫星')}</span></span>
      </a>`
        )
        .join('\n      ')}
    </div>
  </div>`;
}

export function header(section = '') {
  const nav = MAIN_NAV.map((item) => {
    const active = item.section === section;
    const cls = item.optional ? ' class="nav-optional"' : '';
    if (!item.menu) {
      return `<li${cls}><a class="nav-link" href="${url(item.href)}"${active ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
    }
    return `<li class="nav-item--menu" data-menu>
        <button class="nav-link" type="button" aria-expanded="false" aria-controls="nav-${item.menu}">
          ${item.label}${icon('chevron-down', { size: 12, cls: 'nav-link__caret' })}
        </button>
        ${item.menu === 'topics' ? navPanelTopics() : navPanelPlanets()}
      </li>`;
  }).join('\n      ');

  return `<div class="topbar">
    <div class="container topbar__inner">
      <span class="topbar__spark" aria-hidden="true">✦</span>
      <span class="topbar__note"><strong>${esc(SITE.slogan)}</strong> 全站 ${articleStats.total} 篇宇宙文章、${tools.length} 个互动模拟器，免费学习，不收集个人信息。</span>
      <span class="topbar__note-short">面向小学 1—6 年级的宇宙探索馆</span>
      <a href="${url('for-parents/')}">家长与教师指南</a>
    </div>
  </div>
  <header class="site-header" data-site-header>
    <div class="container site-header__inner">
      <a class="brand" href="${url('')}">
        <img class="brand__mark" src="/assets/images/brand/logo.svg" alt="奇妙宇宙探索馆标志" width="44" height="44">
        <span class="brand__text">
          <span class="brand__name">${esc(SITE.cn)}</span>
          <span class="brand__tag">SPACEWONDER</span>
        </span>
      </a>
      <nav class="primary-nav" aria-label="主导航">
        <ul class="primary-nav__list">
          ${nav}
        </ul>
      </nav>
      <div class="header-actions">
        <button class="icon-btn" type="button" data-search-open aria-label="搜索文章与专题" aria-haspopup="dialog">
          ${icon('search')}
        </button>
        <a class="icon-btn" href="${url('exploration-log/')}" aria-label="我的探索日志">
          ${icon('log')}
          <span class="icon-btn__count" data-count-fav data-count="0" aria-hidden="true"></span>
        </a>
        <button class="icon-btn menu-toggle" type="button" data-drawer-open aria-label="打开导航菜单" aria-expanded="false" aria-controls="site-drawer">
          ${icon('menu')}
        </button>
      </div>
    </div>
  </header>`;
}

/* ---------------- 抽屉 ---------------- */

export function drawer() {
  return `<div class="drawer" id="site-drawer" aria-hidden="true">
    <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="网站导航">
      <div class="drawer__head">
        <a class="brand" href="${url('')}">
          <img class="brand__mark" src="/assets/images/brand/logo.svg" alt="" width="38" height="38">
          <span class="brand__text"><span class="brand__name">${esc(SITE.cn)}</span><span class="brand__tag">SPACEWONDER</span></span>
        </a>
        <button class="icon-btn" type="button" data-drawer-close aria-label="关闭菜单">${icon('close')}</button>
      </div>
      <div class="drawer__body">
        <p class="drawer__section-title">开始探索</p>
        <a class="drawer__link" href="${url('')}">${icon('home', { size: 16 })}首页</a>
        <a class="drawer__link" href="${url('challenges/')}">${icon('quiz', { size: 16 })}宇宙挑战</a>
        <a class="drawer__link" href="${url('exploration-log/')}">${icon('log', { size: 16 })}我的探索日志</a>
        <a class="drawer__link" href="${url('astronomy-guide/')}">${icon('telescope', { size: 16 })}观星入门指南</a>
        <p class="drawer__section-title">十二大专题</p>
        ${topics
          .map(
            (t) => `<a class="drawer__link" href="${url(`topics/${t.slug}/`)}" style="--tone:${t.color}">
            ${icon(t.icon, { size: 16 })}${esc(t.name)}
          </a>`
          )
          .join('\n        ')}
        <p class="drawer__section-title">太阳系天体</p>
        ${[...planets, sun, ...dwarfs]
          .map((p) => `<a class="drawer__link" href="${url(`planets/${p.slug}/`)}">${icon('planet', { size: 16 })}${esc(p.name)}</a>`)
          .join('\n        ')}
        <p class="drawer__section-title">更多</p>
        <a class="drawer__link" href="${url('missions/')}">${icon('flag', { size: 16 })}航天任务时间线</a>
        <a class="drawer__link" href="${url('scientists/')}">${icon('users', { size: 16 })}科学家故事</a>
        <a class="drawer__link" href="${url('tools/')}">${icon('grid', { size: 16 })}全部互动工具</a>
        <a class="drawer__link" href="${url('about/')}">${icon('info', { size: 16 })}关于本站</a>
        <a class="drawer__link" href="${url('for-parents/')}">${icon('shield', { size: 16 })}家长与教师指南</a>
        <a class="btn btn--primary btn--block drawer__cta" href="${url('challenges/')}">${icon('trophy', { size: 18 })} 开始今日挑战</a>
      </div>
    </div>
  </div>`;
}

/* ---------------- 搜索层 ---------------- */

export function searchOverlay() {
  return `<div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-labelledby="search-label" aria-hidden="true">
    <div class="search-dialog">
      <form class="search-dialog__field" role="search" data-search-form>
        ${icon('search')}
        <label class="visually-hidden" id="search-label" for="search-input">搜索文章、专题和工具</label>
        <input class="search-dialog__input" id="search-input" type="search" placeholder="搜索文章、行星、任务，例如「黑洞」「嫦娥」「光年」" autocomplete="off" data-search-input>
        <button class="search-dialog__close" type="button" data-search-close>Esc</button>
      </form>
      <div class="search-results" data-search-results>
        <p class="search-hint">热门搜索：<a href="${url('search/?q=月球')}">月球</a> · <a href="${url('search/?q=黑洞')}">黑洞</a> · <a href="${url('search/?q=嫦娥')}">嫦娥</a> · <a href="${url('search/?q=光年')}">光年</a> · <a href="${url('search/?q=土星')}">土星</a></p>
      </div>
    </div>
  </div>`;
}

/* ---------------- 页脚 ---------------- */

export function footer() {
  return `<footer class="site-footer">
    <div class="container footer__inner">
      <div class="footer__grid">
        <div class="footer__brand">
          <a class="brand" href="${url('')}">
            <img class="brand__mark" src="/assets/images/brand/logo.svg" alt="" width="46" height="46">
            <span class="brand__text"><span class="brand__name">${esc(SITE.cn)}</span><span class="brand__tag">SPACEWONDER</span></span>
          </a>
          <p class="footer__intro">${esc(SITE.slogan)}<br>${esc(SITE.sloganEn)}</p>
          <div class="footer__safety">
            <strong>面向儿童的科学网站</strong>
            本站不收集姓名、学校、地址等个人信息；不使用账号系统；学习记录只保存在你自己的浏览器里。太阳观测必须使用专业认证设备并由成人陪同。
          </div>
        </div>
        <div class="footer__col">
          <h3>十二大专题</h3>
          <ul class="footer__links">
            ${topics.slice(0, 6).map((t) => `<li><a href="${url(`topics/${t.slug}/`)}">${esc(t.name)}</a></li>`).join('\n            ')}
          </ul>
        </div>
        <div class="footer__col">
          <h3>继续探索</h3>
          <ul class="footer__links">
            ${topics.slice(6).map((t) => `<li><a href="${url(`topics/${t.slug}/`)}">${esc(t.name)}</a></li>`).join('\n            ')}
          </ul>
        </div>
        <div class="footer__col">
          <h3>工具与帮助</h3>
          <ul class="footer__links">
            <li><a href="${url('tools/')}">互动宇宙工具</a></li>
            <li><a href="${url('missions/')}">航天任务时间线</a></li>
            <li><a href="${url('astronomy-guide/')}">观星入门指南</a></li>
            <li><a href="${url('scientists/')}">科学家故事</a></li>
            <li><a href="${url('challenges/')}">宇宙知识挑战</a></li>
            <li><a href="${url('exploration-log/')}">我的探索日志</a></li>
            <li><a href="${url('about/')}">关于本站与资料来源</a></li>
            <li><a href="${url('for-parents/')}">家长与教师指南</a></li>
            <li><a href="${SITE.repo}" rel="noopener">GitHub 仓库</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© ${SITE.year} ${esc(SITE.cn)} SpaceWonder · 面向中国小学生的宇宙探索网站 · 内容用于学习，不替代课堂教学</p>
        <p class="footer__motto">${esc(SITE.sloganEn)}</p>
      </div>
    </div>
  </footer>
  <button class="to-top" type="button" data-to-top aria-label="回到页面顶部">${icon('arrow-up', { size: 18 })}</button>`;
}

/* ---------------- 页面骨架 ---------------- */

export function layout(o) {
  const canonical = absolute(o.path || '');
  const ogImage = absolute(o.ogImage || SITE.heroImage);
  const scripts = (o.scripts || []).map((s) => `<script type="module" src="${s}"></script>`).join('\n  ');
  const jsonLd = o.jsonLd ? `<script type="application/ld+json">${JSON.stringify(o.jsonLd)}</script>` : '';
  const robots = o.noindex ? '<meta name="robots" content="noindex">' : '';
  const bodyAttrs = [
    `class="page ${o.bodyClass || ''}"`,
    o.article ? `data-article-slug="${esc(o.article.slug)}" data-article-title="${esc(o.article.title)}" data-article-topic="${esc(o.article.topic)}"` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(o.title)}</title>
  <meta name="description" content="${esc(o.description)}">
  <link rel="canonical" href="${canonical}">
  ${robots}
  <meta name="theme-color" content="#101B3C">
  <meta name="color-scheme" content="dark">
  <meta property="og:type" content="${o.article ? 'article' : 'website'}">
  <meta property="og:site_name" content="${esc(SITE.cn)}">
  <meta property="og:title" content="${esc(o.title)}">
  <meta property="og:description" content="${esc(o.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <meta name="sw-base" content="${BASE}">
  <link rel="stylesheet" href="/src/styles/main.css">
  ${jsonLd}
</head>
<body ${bodyAttrs}>
  <a class="skip-link" href="#main">跳到主要内容</a>
  ${header(o.section)}
  <main class="site-main" id="main">
${o.main}
  </main>
  ${footer()}
  ${drawer()}
  ${searchOverlay()}
  <script type="module" src="/src/main.js"></script>
  ${scripts}
</body>
</html>
`;
}

/* ---------------- 通用组件 ---------------- */

export function breadcrumb(items, tone) {
  const list = items
    .map((it, i) => {
      if (i === items.length - 1) {
        return `<li><span class="breadcrumb__current" aria-current="page">${esc(it.label)}</span></li>`;
      }
      return `<li><a href="${it.href}">${esc(it.label)}</a><span class="breadcrumb__sep" aria-hidden="true">/</span></li>`;
    })
    .join('');
  return `<nav class="breadcrumb" aria-label="面包屑导航"${tone ? ` style="${tone}"` : ''}>
    <div class="container"><ol class="breadcrumb__list">${list}</ol></div>
  </nav>`;
}

export function sectionHead({ eyebrow, title, desc, aside, id }) {
  return `<div class="section-head">
    <div class="section-head__text">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
      <h2${id ? ` id="${id}"` : ''}>${title}</h2>
      ${desc ? `<p>${desc}</p>` : ''}
    </div>
    ${aside ? `<div class="section-head__aside">${aside}</div>` : ''}
  </div>`;
}

export function topicCard(t, opts = {}) {
  const count = articlesByTopic(t.slug).length;
  if (opts.art) {
    return `<a class="topic-card topic-card--art" href="${url(`topics/${t.slug}/`)}" style="${topicStyle(t)}">
      <span class="topic-card__media">
        <img src="/assets/images/topics/${t.slug}.svg" alt="${esc(t.name)}专题封面插画" width="800" height="450" loading="${opts.eager ? 'eager' : 'lazy'}" decoding="async">
        <span class="topic-card__index">${t.index}</span>
      </span>
      <span class="topic-card__body">
        <h3>${esc(t.name)}</h3>
        <p>${esc(t.tagline)}</p>
        <span class="topic-card__foot"><span>${count} 篇文章 · ${esc(t.grades)}</span><span>进入 →</span></span>
      </span>
    </a>`;
  }
  return `<a class="topic-card" href="${url(`topics/${t.slug}/`)}" style="${topicStyle(t)}">
    <span class="topic-card__index">${t.index}</span>
    <span class="topic-card__icon">${icon(t.icon, { size: 20 })}</span>
    <h3>${esc(t.name)}</h3>
    <p>${esc(t.tagline)}</p>
    <span class="topic-card__tags">${t.concepts.slice(0, 3).map((c) => `<span>${esc(c)}</span>`).join('')}</span>
    <span class="topic-card__foot"><span>${count} 篇文章</span><span>进入 →</span></span>
  </a>`;
}

export function articleCard(a, opts = {}) {
  const t = topicBySlug(a.topic);
  return `<article class="article-card" style="${t ? topicStyle(t) : ''}">
    <div class="article-card__media">
      <a href="${url(`articles/${a.slug}/`)}" aria-label="阅读：${esc(a.title)}">
        <img src="${a.cover}" alt="${esc(a.title)}配图" width="800" height="420" loading="${opts.eager ? 'eager' : 'lazy'}" decoding="async">
      </a>
      <span class="article-card__topic">${esc(t ? t.shortName : '宇宙')}</span>
    </div>
    <div class="article-card__body">
      <h3><a href="${url(`articles/${a.slug}/`)}">${esc(a.title)}</a></h3>
      <p class="article-card__desc">${esc(a.summary)}</p>
      <div class="article-card__meta">
        <span>${icon('user', { size: 13 })}${esc(a.grade)}</span>
        <span>${icon('clock', { size: 13 })}${a.minutes} 分钟</span>
      </div>
    </div>
  </article>`;
}

export function articleRow(a) {
  return `<a class="article-row" href="${url(`articles/${a.slug}/`)}">
    <span class="article-row__media"><img src="${a.cover}" alt="" width="148" height="92" loading="lazy"></span>
    <span>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.summary)}</p>
      <span class="article-row__meta"><span>${a.minutes} 分钟</span><span>${esc(a.grade)}</span></span>
    </span>
    <span class="article-row__arrow" aria-hidden="true">→</span>
  </a>`;
}

export function planetCard(p) {
  const isMoon = p.slug === 'moon';
  return `<a class="planet-card" href="${url(`planets/${p.slug}/`)}">
    <img class="planet-card__art" src="/assets/images/planets/${p.slug}.svg" alt="${esc(p.name)}插画" width="300" height="300" loading="lazy">
    <h3>${esc(p.name)}</h3>
    <span class="planet-card__en">${esc(p.en)}</span>
    <span class="planet-card__data">
      <span>直径<b>${esc(p.stats[0].value.replace('约 ', ''))}</b></span>
      <span>${isMoon ? '距离' : '公转'}<b>${esc(isMoon ? '38.4 万 km' : p.stats[2].value.replace('约 ', ''))}</b></span>
    </span>
  </a>`;
}

export function toolCard(t) {
  return `<a class="tool-card" href="${url(`tools/${t.slug}/`)}">
    <span class="tool-card__num">${t.num}</span>
    <span class="tool-card__art"><img src="/assets/images/tools/${t.slug}.svg" alt="${esc(t.title)}示意图" width="400" height="240" loading="lazy"></span>
    <h3>${esc(t.title)}</h3>
    <p>${esc(t.desc)}</p>
    <span class="tool-card__foot"><span>${t.grade[0]}–${t.grade[1]} 年级 · ${t.minutes} 分钟</span><span>打开 →</span></span>
  </a>`;
}

export function personCard(s) {
  return `<article class="person-card">
    <div class="person-card__top">
      <span class="person-card__avatar">${icon(s.art || 'user', { size: 24 })}</span>
      <div><h3>${esc(s.name)}</h3><span class="person-card__years">${esc(s.years)}</span></div>
    </div>
    <p class="person-card__quote">${esc(s.quote)}</p>
    <span class="person-card__field">${esc(s.field)} · ${esc(s.country)}</span>
  </article>`;
}

export function timelineItem(m, toneColor = 'var(--cyan)') {
  return `<article class="timeline__item" style="--tone:${toneColor}">
    <span class="timeline__year">${m.year} · ${esc(m.date)}<span class="timeline__org">${esc(m.org)}</span></span>
    <h3>${esc(m.title)}</h3>
    <p>${esc(m.summary)}</p>
  </article>`;
}

export function articleList(a) {
  return `<a class="article-list__item" href="${url(`articles/${a.slug}/`)}">
    <img src="${a.cover}" alt="" width="68" height="52" loading="lazy">
    <span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></span>
  </a>`;
}

export { icon, topics, planets, dwarfs, sun, moon, tools, allArticles, articlesByTopic, articleStats, topicBySlug };
