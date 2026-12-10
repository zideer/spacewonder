/**
 * 文章页面：/articles/<slug>/ 与全部文章索引
 */
import {
  SITE,
  url,
  esc,
  topicStyle,
  breadcrumb,
  sectionHead,
  articleCard,
  icon,
  topics,
  tools,
  allArticles,
  articlesByTopic,
  articleStats,
  topicBySlug,
  layout,
} from './site.mjs';
import { questionById } from '../../src/data/challenges.js';

function readingTime(a) {
  return a.minutes;
}

function articleHero(a, t) {
  return `${breadcrumb(
    [
      { label: '首页', href: url('') },
      { label: t.name, href: url(`topics/${t.slug}/`) },
      { label: a.title },
    ],
    topicStyle(t)
  )}
  <section class="article-hero" style="${topicStyle(t)}">
    <div class="container article-hero__inner">
      <div>
        <span class="badge badge--tone">${icon(t.icon, { size: 13 })} ${esc(t.name)}</span>
        <h1>${esc(a.title)}</h1>
        <p class="article-hero__summary">${esc(a.summary)}</p>
        <div class="article-hero__meta">
          <span class="badge badge--glass">${icon('users', { size: 13 })} ${esc(a.grade)}</span>
          <span class="badge badge--glass">${icon('clock', { size: 13 })} 约 ${readingTime(a)} 分钟</span>
          ${a.tags.slice(0, 3).map((x) => `<span class="chip">${esc(x)}</span>`).join('')}
        </div>
      </div>
      <figure class="article-hero__art">
        <img src="${a.cover}" alt="${esc(a.title)}配图（原创示意图）" width="800" height="420">
      </figure>
    </div>
  </section>`;
}

function toc(a) {
  return `<nav class="aside-card" aria-label="文章目录">
    <h3>本文目录</h3>
    <div class="toc">
      <a href="#start">开场问题</a>
      ${a.sections.map((s, i) => `<a href="#sec-${i + 1}">${esc(s.h)}</a>`).join('')}
      <a href="#story">真实故事</a>
      <a href="#quiz">思考与解析</a>
      <a href="#refs">参考资料</a>
    </div>
  </nav>`;
}

function relatedAside(a, t) {
  const others = articlesByTopic(t.slug).filter((x) => x.slug !== a.slug).slice(0, 4);
  return `<div class="aside-card">
    <h3>同专题推荐</h3>
    <div class="aside-card__links">
      ${others.map((x) => `<a href="${url(`articles/${x.slug}/`)}">${icon('arrow-right', { size: 13 })} ${esc(x.title)}</a>`).join('')}
    </div>
  </div>
  <div class="aside-card">
    <h3>配套工具</h3>
    <div class="aside-card__links">
      ${t.tools
        .map((slug) => tools.find((x) => x.slug === slug))
        .filter(Boolean)
        .map((tool) => `<a href="${url(`tools/${tool.slug}/`)}">${icon(tool.icon, { size: 15 })} ${esc(tool.title)}</a>`)
        .join('')}
    </div>
    <p class="aside-card__note" style="margin-top:10px">工具均为教学示意，用来说明概念，不用于专业计算。</p>
  </div>
  <div class="aside-card">
    <h3>科学说明</h3>
    <p class="aside-card__note">本文区分观测事实、主流科学模型与尚未解决的问题。涉及具体数据时采用公开近似值，并标明“约”。</p>
  </div>`;
}

function body(a) {
  return `<div class="article-body" data-article-body>
    <div class="keypoints" id="start">
      <h3>开场问题</h3>
      <p style="font-size:1.02rem;color:var(--ink);line-height:1.8">${esc(a.hook)}</p>
    </div>
    <div class="keypoints" style="margin-top:18px">
      <h3>先记住这几个要点</h3>
      <ul>${a.keyPoints.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
    </div>
    ${a.intro.map((p) => `<p>${esc(p)}</p>`).join('\n    ')}
    ${a.sections
      .map(
        (s, i) => `<h2 id="sec-${i + 1}">${esc(s.h)}</h2>
    ${s.p.map((p) => `<p>${esc(p)}</p>`).join('\n    ')}`
      )
      .join('\n    ')}
    <h2 id="numbers">用数字感受它</h2>
    <div class="number-grid">
      ${a.numbers.map((n) => `<div class="number-item"><span>${esc(n.label)}</span><b>${esc(n.value)}</b><small>${esc(n.note)}</small></div>`).join('\n      ')}
    </div>
    <h2 id="myth">常见误区</h2>
    <div class="callout callout--myth">
      <span class="callout__label">${icon('info', { size: 14 })} 误区：</span>
      <p>${esc(a.misconception.myth)}</p>
      <span class="callout__label" style="margin-top:8px;color:var(--cyan)">${icon('check', { size: 14 })} 正确理解：</span>
      <p>${esc(a.misconception.truth)}</p>
    </div>
    <h2 id="story">真实故事</h2>
    <div class="story-box">
      <h3>${esc(a.story.title)}</h3>
      <p>${esc(a.story.text)}</p>
    </div>
    <h2 id="quiz">想一想，再对答案</h2>
    <div class="quiz-block">
      ${a.quiz
        .map(
          (q, i) => `<div class="quiz-item">
        <div class="quiz-item__q"><span>Q${i + 1}</span><span>${esc(q.q)}</span></div>
        <details><summary>查看答案与解析</summary><p>${esc(q.a)}</p></details>
      </div>`
        )
        .join('\n      ')}
    </div>
    <h2 id="extend">继续探索</h2>
    <ul>
      ${a.extend.map((e) => `<li>${esc(e)}</li>`).join('\n      ')}
    </ul>
    <h2 id="refs">参考资料与延伸阅读</h2>
    <div class="refs">
      <p>以下为公开资料入口。具体数值与任务进展请以来源机构的最新发布为准。</p>
      <ol>
        ${a.refs.map((r) => `<li><a href="${esc(r.url)}" rel="noopener noreferrer" target="_blank">${esc(r.label)}</a></li>`).join('\n        ')}
      </ol>
    </div>
    <div class="article-foot">
      <button class="fav-btn" type="button" data-fav="${a.slug}" aria-pressed="false">${icon('heart', { size: 16 })} 收藏这篇文章</button>
      <a class="btn btn--sm btn--ghost" href="${url(`topics/${a.topic}/`)}">${icon('arrow-right', { size: 14 })} 回到${esc(topicBySlug(a.topic).shortName)}专题</a>
    </div>
  </div>`;
}

function prevNext(a) {
  const list = articlesByTopic(a.topic);
  const i = list.findIndex((x) => x.slug === a.slug);
  const prev = list[i - 1];
  const next = list[i + 1];
  return `<div class="prev-next">
    ${prev ? `<a href="${url(`articles/${prev.slug}/`)}"><span>← 上一篇</span><strong>${esc(prev.title)}</strong></a>` : '<span></span>'}
    ${next ? `<a href="${url(`articles/${next.slug}/`)}"><span>下一篇 →</span><strong>${esc(next.title)}</strong></a>` : '<span></span>'}
  </div>`;
}

export function articlePage(a) {
  const t = topicBySlug(a.topic);
  const related = [...articlesByTopic(a.topic).filter((x) => x.slug !== a.slug)].slice(0, 3);
  const main = `${articleHero(a, t)}
  <section class="page-section">
    <div class="container article-layout">
      <div>
        ${body(a)}
        ${prevNext(a)}
      </div>
      <aside class="article-aside">
        ${toc(a)}
        ${relatedAside(a, t)}
      </aside>
    </div>
  </section>
  ${
    related.length
      ? `<section class="section section--alt">
    <div class="container">
      ${sectionHead({ eyebrow: 'More · 继续阅读', title: '同专题的其它文章', desc: '按顺序阅读，或者挑一个你最想知道的问题。' })}
      <div class="card-grid">
        ${related.map((x) => articleCard(x)).join('\n        ')}
      </div>
    </div>
  </section>`
      : ''
  }`;

  return layout({
    title: `${a.title} · ${t.name} · ${SITE.cn}`,
    description: `${a.summary} 适合${a.grade}阅读的宇宙科普文章，包含核心知识点、常见误区、真实故事、思考题与参考资料。`,
    path: `articles/${a.slug}/`,
    section: 'topics',
    ogImage: a.cover,
    article: a,
    bodyClass: 'page-article',
    main,
    scripts: [],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.summary,
      image: `${SITE.origin}${a.cover.replace(/^\//, '')}`,
      inLanguage: 'zh-CN',
      articleSection: t.name,
      isPartOf: { '@type': 'WebSite', name: SITE.cn, url: SITE.origin },
      publisher: { '@type': 'Organization', name: 'SpaceWonder' },
      educationalLevel: a.grade,
    },
  });
}

export function articlesIndexPage() {
  const byTopic = topics
    .map((t) => ({ t, list: articlesByTopic(t.slug) }))
    .filter((x) => x.list.length);
  const main = `${breadcrumb([
    { label: '首页', href: url('') },
    { label: '全部文章' },
  ])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/astronomy.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">文章库</span>
        <h1>全部宇宙知识文章</h1>
        <p class="page-hero__desc">共 ${articleStats.total} 篇文章，覆盖 ${topics.length} 个专题。可以按专题浏览，也可以直接搜索你好奇的问题。</p>
        <div class="page-hero__meta">
          <span class="badge badge--gold">${articleStats.total} 篇</span>
          <span class="badge badge--soft">每篇含误区、故事与思考题</span>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="filter-bar" data-article-filter>
        <button class="filter-btn" type="button" data-filter="all" aria-pressed="true">全部</button>
        ${topics.map((t) => `<button class="filter-btn" type="button" data-filter="${t.slug}" aria-pressed="false">${esc(t.shortName)}</button>`).join('')}
        <label class="search-inline">${icon('search', { size: 15 })}
          <input type="search" placeholder="筛选标题…" data-article-search aria-label="筛选文章标题">
        </label>
      </div>
      <div data-article-groups>
        ${byTopic
          .map(
            ({ t, list }) => `<div data-group="${t.slug}" style="margin-bottom:34px">
          <div class="group-head"><h2>${esc(t.name)}</h2><a class="btn btn--sm btn--ghost" href="${url(`topics/${t.slug}/`)}">专题首页</a></div>
          <div class="article-list">
            ${list
              .map(
                (a) => `<a class="article-list__item" href="${url(`articles/${a.slug}/`)}" data-title="${esc(a.title)}">
              <img src="${a.cover}" alt="" width="68" height="52" loading="lazy">
              <span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></span>
            </a>`
              )
              .join('\n            ')}
          </div>
        </div>`
          )
          .join('\n        ')}
      </div>
      <div class="filter-empty" data-filter-empty hidden>没有匹配的文章，换个关键词试试。</div>
    </div>
  </section>`;

  return layout({
    title: `全部文章 · ${SITE.cn}`,
    description: `SpaceWonder 全部 ${articleStats.total} 篇中文宇宙科普文章，覆盖地球与月球、太阳系、恒星、星系、黑洞、宇宙起源、航天史、中国航天、探测器、地外生命、太空生活与天文观测。`,
    path: 'articles/',
    section: 'topics',
    main,
    scripts: ['/src/pages/articles.js'],
  });
}
