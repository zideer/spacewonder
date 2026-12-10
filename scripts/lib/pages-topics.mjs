/**
 * 专题页面：/topics/<slug>/ 与 /topics/ 总览
 */
import {
  SITE,
  url,
  esc,
  topicStyle,
  breadcrumb,
  sectionHead,
  articleCard,
  articleList,
  topicCard,
  toolCard,
  planetCard,
  icon,
  topics,
  planets,
  tools,
  articlesByTopic,
  articleStats,
  layout,
} from './site.mjs';

function topicHero(t) {
  const count = articlesByTopic(t.slug).length;
  return `${breadcrumb([
    { label: '首页', href: url('') },
    { label: '探索专题', href: url('topics/') },
    { label: t.name },
  ])}
  <section class="page-hero" style="${topicStyle(t)}">
    <div class="page-hero__bg"><img src="/assets/images/topics/${t.slug}.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">专题 <b>${t.index}</b> / 12</span>
        <h1>${esc(t.name)}</h1>
        <p class="page-hero__desc">${esc(t.description)}</p>
        <div class="page-hero__meta">
          <span class="badge badge--tone">${icon('bookopen', { size: 13 })} ${count} 篇文章</span>
          <span class="badge badge--glass">${icon('users', { size: 13 })} ${esc(t.grades)}</span>
          ${t.concepts.slice(0, 3).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}
        </div>
      </div>
      <div class="page-hero__visual">
        <img src="/assets/images/topics/${t.slug}.svg" alt="${esc(t.name)}专题插画" width="800" height="450">
      </div>
    </div>
  </section>`;
}

function introSection(t) {
  return `<section class="section section--tight">
    <div class="container">
      <div class="topic-intro">
        <div class="topic-intro__body">
          ${t.intro.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
          <div class="topic-tool-strip" style="margin-top:22px">
            <span>配套互动工具：</span>
            ${t.tools
              .map((slug) => tools.find((x) => x.slug === slug))
              .filter(Boolean)
              .map((tool) => `<a href="${url(`tools/${tool.slug}/`)}">${icon(tool.icon, { size: 15 })} ${esc(tool.short)}</a>`)
              .join('<span>·</span>')}
          </div>
        </div>
        <aside class="topic-intro__aside">
          <div class="topic-fact">
            <h3>本专题的核心问题</h3>
            <ul>${t.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
          </div>
          <div class="topic-fact">
            <h3>你会学到</h3>
            <ul>${t.concepts.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
          </div>
        </aside>
      </div>
      <div class="topic-highlight-grid" style="margin-top:28px">
        ${t.highlights.map((h) => `<div class="topic-highlight"><b>${esc(h.t)}</b><p>${esc(h.d)}</p></div>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function articlesSection(t) {
  const all = articlesByTopic(t.slug);
  if (!all.length) return '';
  return `<section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Articles · 知识文章',
        title: `${t.name} · 全部文章`,
        desc: `共 ${all.length} 篇，按学习顺序分组。每篇都有核心知识点、常见误区与思考题。`,
      })}
      ${t.groups
        .map((g) => {
          const items = g.slugs.map((slug) => all.find((a) => a.slug === slug)).filter(Boolean);
          if (!items.length) return '';
          return `<div style="margin-bottom:30px">
            <div class="group-head"><h2>${esc(g.title)}</h2></div>
            <div class="article-list">
              ${items.map((a) => articleList(a)).join('\n              ')}
            </div>
          </div>`;
        })
        .join('\n      ')}
      ${all.filter((a) => !t.groups.some((g) => g.slugs.includes(a.slug))).length
        ? `<div style="margin-bottom:30px">
            <div class="group-head"><h2>更多文章</h2></div>
            <div class="article-list">
              ${all
                .filter((a) => !t.groups.some((g) => g.slugs.includes(a.slug)))
                .map((a) => articleList(a))
                .join('\n              ')}
            </div>
          </div>`
        : ''}
    </div>
  </section>`;
}

function planetsSection(t) {
  if (t.slug !== 'solar-system') return '';
  return `<section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Planets · 独立天体页面',
        title: '逐一认识太阳系的天体',
        desc: '每颗行星都有基本资料、与地球的比较、探测历史和有趣事实。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('planets/earth/')}">从地球开始 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="planet-grid">
        ${planets.map((p) => planetCard(p)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function toolsSection(t) {
  const list = t.tools.map((slug) => tools.find((x) => x.slug === slug)).filter(Boolean);
  return `<section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Simulators · 动手探索',
        title: '用互动工具理解这些概念',
        desc: '所有工具都在本地运行，不需要登录，也不会收集你的数据。',
      })}
      <div class="card-grid">
        ${list.map((tool) => toolCard(tool)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function relatedSection(t) {
  const i = topics.indexOf(t);
  const next = [1, 2, 3].map((n) => topics[(i + n) % topics.length]);
  return `<section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Continue · 继续探索',
        title: '接下来，去哪里？',
        desc: '宇宙是一个整体，不同专题之间有着密切的联系。',
      })}
      <div class="topic-grid topic-grid--3">
        ${next.map((n) => topicCard(n, { art: true })).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function topicCta(t) {
  return `<section class="section section--tight">
    <div class="container">
      <div class="challenge-cta" style="${topicStyle(t)}">
        <div>
          <h2>读完文章，来检验一下你的理解</h2>
          <p>用 8 道题回顾「${esc(t.name)}」的关键知识，答完即时看解析，记录只保存在你的浏览器里。</p>
        </div>
        <div class="challenge-cta__actions">
          <a class="btn btn--primary" href="${url('challenges/')}">${icon('quiz', { size: 17 })} 开始知识挑战</a>
          <a class="btn btn--ghost" href="${url('tools/')}">打开全部工具</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function topicPage(t) {
  const all = articlesByTopic(t.slug);
  const main = [
    topicHero(t),
    introSection(t),
    articlesSection(t),
    planetsSection(t),
    toolsSection(t),
    relatedSection(t),
    topicCta(t),
  ].join('\n');

  return layout({
    title: `${t.name} · ${SITE.cn} SpaceWonder`,
    description: `${t.description} 共 ${all.length} 篇中文科普文章，适合${t.grades}。`,
    path: `topics/${t.slug}/`,
    section: 'topics',
    ogImage: `/assets/images/topics/${t.slug}.svg`,
    main,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${t.name} · ${SITE.cn}`,
      description: t.description,
      url: `${SITE.origin}topics/${t.slug}/`,
      isPartOf: { '@type': 'WebSite', name: SITE.cn, url: SITE.origin },
    },
  });
}

export function topicsIndexPage() {
  const main = `${breadcrumb([
    { label: '首页', href: url('') },
    { label: '探索专题' },
  ])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/universe.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">十二大专题</span>
        <h1>宇宙探索地图</h1>
        <p class="page-hero__desc">从脚下的地球出发，一路走向太阳系、恒星、星系、黑洞与宇宙起源。每个专题都可以独立阅读，也可以按顺序走完整条路线。</p>
        <div class="page-hero__meta">
          <span class="badge badge--gold">${topics.length} 个专题</span>
          <span class="badge badge--soft">${articleStats.total} 篇文章</span>
          <span class="badge badge--glass">${tools.length} 个互动工具</span>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="topic-grid">
        ${topics.map((t) => topicCard(t, { art: true })).join('\n        ')}
      </div>
    </div>
  </section>`;

  return layout({
    title: `全部探索专题 · ${SITE.cn}`,
    description: `SpaceWonder 的 12 个宇宙探索专题：地球与月球、太阳系、恒星、星系、黑洞、宇宙起源、人类航天、中国航天、太空探测、地外生命、太空生活、天文观测。`,
    path: 'topics/',
    section: 'topics',
    main,
  });
}
