/**
 * 天体页面：/planets/<slug>/ 与总览 /planets/
 */
import {
  SITE,
  url,
  esc,
  breadcrumb,
  sectionHead,
  articleList,
  toolCard,
  icon,
  planets,
  dwarfs,
  sun,
  moon,
  tools,
  articlesByTopic,
  layout,
} from './site.mjs';

const ALL_BODIES = [...planets, sun, moon, ...dwarfs];

const TOPIC_OF = (slug) => {
  if (slug === 'moon') return 'earth-moon';
  if (slug === 'sun') return 'solar-system';
  if (slug === 'pluto') return 'solar-system';
  return 'solar-system';
};

function hero(p) {
  return `${breadcrumb([
    { label: '首页', href: url('') },
    { label: '太阳系', href: url('planets/') },
    { label: p.name },
  ])}
  <section class="planet-hero">
    <div class="container planet-hero__inner">
      <div class="planet-hero__art">
        <img src="/assets/images/planets/${p.slug}.svg" alt="${esc(p.name)}原创插画" width="420" height="420" fetchpriority="high">
      </div>
      <div>
        <span class="planet-hero__en">${esc(p.en)} · ${esc(p.type)}</span>
        <h1>${esc(p.name)}</h1>
        <p class="planet-hero__intro">${esc(p.intro)}</p>
        <div class="planet-hero__stats">
          ${p.stats
            .slice(0, 4)
            .map((s) => `<div class="planet-stat"><span>${esc(s.label)}</span><b>${esc(s.value)}</b></div>`)
            .join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function factsAndStats(p) {
  const topic = TOPIC_OF(p.slug);
  const articles = articlesByTopic(topic).filter((a) => a.slug !== 'sun-star').slice(0, 5);
  return `<section class="section section--tight">
    <div class="container">
      <div class="article-layout article-layout--planet">
        <div>
          <div class="group-head"><h2>基本资料</h2></div>
          <table class="compare-table">
            <tbody>
              ${p.stats.map((s) => `<tr><th scope="row">${esc(s.label)}</th><td>${esc(s.value)}${s.note ? `　<span class="muted" style="font-size:.78rem">${esc(s.note)}</span>` : ''}</td></tr>`).join('\n              ')}
            </tbody>
          </table>
          ${
            p.compare
              ? `<div class="group-head" style="margin-top:30px"><h2>和地球比一比</h2></div>
          <table class="compare-table">
            <tbody>
              <tr><th scope="row">直径</th><td>${esc(p.compare.size)}</td></tr>
              <tr><th scope="row">表面重力</th><td>${esc(p.compare.gravity)}</td></tr>
              <tr><th scope="row">公转周期</th><td>${esc(p.compare.year)}</td></tr>
              <tr><th scope="row">自转周期</th><td>${esc(p.compare.day)}</td></tr>
              <tr><th scope="row">卫星数量</th><td>${esc(p.compare.moons)}</td></tr>
            </tbody>
          </table>`
              : ''
          }
          <div class="data-note" style="margin-top:16px">
            ${icon('info', { size: 14 })} 数据为公开资料的近似值，不同来源可能略有差异；“表面温度”指固体表面或云顶温度。插图是原创示意图，颜色与细节经过艺术化处理。
          </div>

          <div class="group-head" style="margin-top:34px"><h2>它有什么特点</h2></div>
          <ul class="fact-list">
            ${p.features.map((f) => `<li>${esc(f)}</li>`).join('\n            ')}
          </ul>

          ${
            p.exploration
              ? `<div class="group-head" style="margin-top:34px"><h2>人类怎样研究它</h2></div>
            <ul class="fact-list">
              ${p.exploration.map((f) => `<li>${esc(f)}</li>`).join('\n              ')}
            </ul>`
              : ''
          }

          ${
            p.facts
              ? `<div class="group-head" style="margin-top:34px"><h2>有趣的事实</h2></div>
            <ul class="fact-list">
              ${p.facts.map((f) => `<li>${esc(f)}</li>`).join('\n              ')}
            </ul>`
              : ''
          }
        </div>
        <aside class="article-aside">
          <div class="aside-card">
            <h3>相关文章</h3>
            <div class="aside-card__links">
              ${articles.map((a) => `<a href="${url(`articles/${a.slug}/`)}">${icon('arrow-right', { size: 13 })} ${esc(a.title)}</a>`).join('')}
            </div>
          </div>
          <div class="aside-card">
            <h3>动手试一下</h3>
            <div class="aside-card__links">
              ${tools
                .filter((t) => ['planet-weight', 'solar-system', 'universe-scale'].includes(t.slug))
                .map((t) => `<a href="${url(`tools/${t.slug}/`)}">${icon(t.icon, { size: 15 })} ${esc(t.title)}</a>`)
                .join('')}
            </div>
          </div>
          <div class="aside-card">
            <h3>继续探索</h3>
            <div class="aside-card__links">
              <a href="${url('topics/solar-system/')}">太阳系大冒险专题</a>
              <a href="${url('planets/')}">全部太阳系天体</a>
              <a href="${url('articles/planetary-scales/')}">太阳系的真实尺度</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
}

function nearby(p) {
  const i = ALL_BODIES.findIndex((x) => x.slug === p.slug);
  const prev = ALL_BODIES[i - 1];
  const next = ALL_BODIES[i + 1];
  return `<section class="section section--tight">
    <div class="container">
      <div class="prev-next">
        ${prev ? `<a href="${url(`planets/${prev.slug}/`)}"><span>← 上一个天体</span><strong>${esc(prev.name)}</strong></a>` : '<span></span>'}
        ${next ? `<a href="${url(`planets/${next.slug}/`)}"><span>下一个天体 →</span><strong>${esc(next.name)}</strong></a>` : '<span></span>'}
      </div>
    </div>
  </section>`;
}

export function planetPage(p) {
  const main = `${hero(p)}
  ${factsAndStats(p)}
  ${nearby(p)}`;

  return layout({
    title: `${p.name} · 太阳系天体 · ${SITE.cn}`,
    description: `${p.name}（${p.en}）：${p.tagline} 了解它的直径、距离、公转周期、温度、卫星与探测历史。`,
    path: `planets/${p.slug}/`,
    section: 'planets',
    ogImage: `/assets/images/planets/${p.slug}.svg`,
    main,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${p.name} · 太阳系天体`,
      description: p.intro,
      inLanguage: 'zh-CN',
      isPartOf: { '@type': 'WebSite', name: SITE.cn, url: SITE.origin },
    },
  });
}

export function planetsIndexPage() {
  const card = (p) => `<a class="planet-card" href="${url(`planets/${p.slug}/`)}">
    <img class="planet-card__art" src="/assets/images/planets/${p.slug}.svg" alt="${esc(p.name)}插画" width="300" height="300" loading="lazy">
    <h3>${esc(p.name)}</h3><span class="planet-card__en">${esc(p.en)}</span>
    <span class="planet-card__data"><span>${esc(p.type)}</span></span>
  </a>`;

  const main = `${breadcrumb([
    { label: '首页', href: url('') },
    { label: '太阳系天体' },
  ])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/solar-system.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">Solar System</span>
        <h1>太阳系天体图鉴</h1>
        <p class="page-hero__desc">一颗恒星、八大行星、一颗矮行星和我们的月球。点击任意天体，查看它的真实资料与探测历史。</p>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="group-head"><h2>八大行星</h2></div>
      <div class="planet-grid">${planets.map(card).join('')}</div>
      <div class="group-head" style="margin-top:34px"><h2>太阳、月球与矮行星</h2></div>
      <div class="planet-grid" style="grid-template-columns:repeat(4,minmax(0,1fr))">
        ${[sun, moon, ...dwarfs].map(card).join('')}
      </div>
      <p class="muted" style="margin-top:14px;font-size:.78rem">插图为原创示意图，星球大小、颜色和细节经过艺术化处理，不代表真实比例。</p>
    </div>
  </section>`;

  return layout({
    title: `太阳系天体图鉴 · ${SITE.cn}`,
    description: '太阳、八大行星、月球与冥王星的资料页：直径、与太阳距离、公转周期、温度、卫星、探测历史与有趣事实。',
    path: 'planets/',
    section: 'planets',
    main,
  });
}
