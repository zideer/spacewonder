/**
 * 首页生成：独立 Hero + 15 个内容板块
 */
import {
  SITE,
  url,
  esc,
  sectionHead,
  topicCard,
  articleCard,
  articleRow,
  planetCard,
  toolCard,
  personCard,
  timelineItem,
  icon,
  topics,
  planets,
  tools,
  allArticles,
  articlesByTopic,
  articleStats,
  topicBySlug,
  layout,
} from './site.mjs';
import { discoveries, knowledgeCards } from '../../src/data/daily.js';
import { missions } from '../../src/data/missions.js';
import { scientists } from '../../src/data/scientists.js';
import { questions } from '../../src/data/challenges.js';

const pickArticle = (slug) => allArticles.find((a) => a.slug === slug);
const words = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

function hero() {
  return `<section class="hero">
    <div class="hero__bg"><img src="/assets/images/hero/hero-space.svg" alt="小小宇航员与机器人伙伴漂浮在布满行星与星云的宇宙中" width="1440" height="900" fetchpriority="high"></div>
    <div class="container hero__inner">
      <div class="hero__copy">
        <span class="hero__badge"><span class="dot">${icon('spark', { size: 14 })}</span><b>中国小学生的宇宙探索馆</b> · 12 个专题 · ${articleStats.total} 篇文章</span>
        <h1>从地球出发，<span class="accent">探索无限宇宙！</span></h1>
        <p class="hero__slogan">从一颗星球到一座星系，从黑洞到宇宙起源，开启一场充满惊奇的宇宙探索之旅。每个知识都标注它属于事实、模型还是仍在研究的问题。</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${url('topics/earth-moon/')}">${icon('compass', { size: 18 })} 开始宇宙探索</a>
          <a class="btn btn--ghost" href="#today">${icon('spark', { size: 18 })} 发现今日天文知识</a>
        </div>
        <div class="hero__stats">
          <div class="hero__stat"><b>${topics.length}</b><span>宇宙探索专题</span></div>
          <div class="hero__stat"><b>${articleStats.total}</b><span>篇中文科学文章</span></div>
          <div class="hero__stat"><b>${tools.length}</b><span>个互动模拟器</span></div>
          <div class="hero__stat"><b>11</b><span>个太阳系天体页面</span></div>
        </div>
      </div>
      <aside class="hero__panel" aria-label="今日推荐入口">
        <div class="hero__panel-head">
          <span>今天从这里开始</span>
          ${icon('orbit', { size: 18 })}
        </div>
        <div class="hero__panel-list">
          <a class="hero__panel-link" href="#today" style="--tone:var(--gold)">
            ${icon('spark', { size: 18 })}
            <span><strong>今日宇宙发现</strong><small>一张图、一段真实观测记录</small></span><em>01</em>
          </a>
          <a class="hero__panel-link" href="${url('tools/solar-system/')}" style="--tone:var(--orange)">
            ${icon('orbit', { size: 18 })}
            <span><strong>太阳系互动探索器</strong><small>点一颗行星，看它的真实资料</small></span><em>02</em>
          </a>
          <a class="hero__panel-link" href="${url('topics/black-holes/')}" style="--tone:var(--violet)">
            ${icon('blackhole', { size: 18 })}
            <span><strong>黑洞不是吸尘器</strong><small>理解事件视界与吸积盘</small></span><em>03</em>
          </a>
          <a class="hero__panel-link" href="${url('challenges/')}" style="--tone:var(--cyan)">
            ${icon('quiz', { size: 18 })}
            <span><strong>今日宇宙挑战</strong><small>每天一题，答完看解析</small></span><em>04</em>
          </a>
          <a class="hero__panel-link" href="${url('topics/china-space/')}" style="--tone:#FF9C65">
            ${icon('flag', { size: 18 })}
            <span><strong>中国航天</strong><small>从东方红一号到天宫空间站</small></span><em>05</em>
          </a>
        </div>
      </aside>
    </div>
    <span class="hero__scroll" aria-hidden="true">Scroll</span>
  </section>`;
}

function todaySection() {
  const d = discoveries[0];
  return `<section class="section" id="today">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Today · 今日宇宙发现',
        title: '宇宙发现档案',
        desc: '从真实观测与任务记录中每天挑选一条，看看科学家是怎样知道这些事的。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('missions/')}">航天任务时间线 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="today" data-today>
        <div class="today__date"><b data-today-day>${new Date().getDate()}</b><span data-today-month>宇宙发现</span></div>
        <div class="today__main">
          <span class="today__tag">${icon('calendar', { size: 13 })} <span data-today-date>${esc(d.date)}</span> · ${esc(d.tag)}</span>
          <h3 data-today-title>${esc(d.title)}</h3>
          <p data-today-text>${esc(d.text)}</p>
          <div class="today__links">
            <a href="${url(`articles/${d.slug}/`)}" data-today-link>阅读相关文章 ${icon('arrow-right', { size: 14 })}</a>
            <a href="${url('topics/universe/')}">更多宇宙奥秘 ${icon('arrow-right', { size: 14 })}</a>
          </div>
        </div>
        <div class="today__art"><img src="/assets/images/topics/universe.svg" alt="宇宙与星系插画" width="800" height="450" loading="lazy"></div>
      </div>
      <div class="card-grid" style="margin-top:22px">
        ${[discoveries[1], discoveries[2], discoveries[3]].map((item) => `<a class="article-list__item" href="${url(`articles/${item.slug}/`)}" style="display:flex;gap:12px;padding:16px;border-radius:18px;border:1px solid var(--line);background:rgba(255,255,255,.025)">
          <span style="flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(255,213,106,.1);color:var(--gold)">${icon('spark', { size: 18 })}</span>
          <span><h3 style="font-size:.92rem;line-height:1.5">${esc(item.title)}</h3><p style="font-size:.74rem;color:var(--ink-4);margin-top:3px">${esc(item.date)} · ${esc(item.tag)}</p></span>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}

function solarStrip() {
  return `<section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Solar System · 我们的家园',
        title: '从太阳出发，拜访八大行星',
        desc: '点击任意天体，查看直径、距离、公转周期与探测历史。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('tools/solar-system/')}">打开互动探索器 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="solar-strip">
        <a class="solar-strip__sun" href="${url('planets/sun/')}">
          <img src="/assets/images/planets/sun.svg" alt="太阳" width="72" height="72" loading="lazy"><span>太阳</span>
        </a>
        <span class="solar-strip__line" aria-hidden="true"></span>
        ${planets
          .map(
            (p) => `<a class="solar-strip__planet" href="${url(`planets/${p.slug}/`)}">
          <img src="/assets/images/planets/${p.slug}.svg" alt="${esc(p.name)}" width="56" height="56" loading="lazy">
          <span>${esc(p.name)}</span><small>${p.order}</small>
        </a>`
          )
          .join('\n        ')}
      </div>
      <p class="muted" style="font-size:.76rem;margin-top:8px">示意图：真实太阳系中，行星之间的距离远大于它们在图中显示的比例。</p>
    </div>
  </section>`;
}

function topicsSection() {
  return `<section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: '12 Topics · 十二大探索领域',
        title: '选择一个方向，开始你的宇宙旅程',
        desc: '从脚下的地球到宇宙的起源，每个专题都有完整介绍、知识文章和配套工具。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('topics/earth-moon/')}">从 01 地球与月球开始 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="topic-grid">
        ${topics.map((t) => topicCard(t)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function featured() {
  const picks = ['moon-phases', 'big-bang', 'china-space-history', 'what-is-star', 'comets', 'light-year']
    .map(pickArticle)
    .filter(Boolean)
    .slice(0, 3);
  const list = allArticles.filter((a) => !picks.includes(a)).slice(0, 3);
  return `<section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Featured · 本周精选',
        title: '这些文章，值得慢慢读',
        desc: '每篇文章都有开场问题、分步讲解、常见误区、真实故事与思考题。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url(`topics/${topics[0].slug}/`)}">浏览全部文章 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="card-grid">
        ${picks.map((a) => articleCard(a, { eager: true })).join('\n        ')}
      </div>
      <div class="article-list" style="margin-top:16px">
        ${list.map((a) => `<a class="article-list__item" href="${url(`articles/${a.slug}/`)}">
          <img src="${a.cover}" alt="" width="68" height="52" loading="lazy">
          <span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></span>
        </a>`).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function blackHoleFeature() {
  const t = topicBySlug('black-holes');
  return `<section class="section" style="--tone:${t.color}">
    <div class="container">
      <div class="feature-band">
        <div class="feature-band__copy">
          <p class="eyebrow">Black Holes · 极端引力</p>
          <h2>黑洞不是宇宙吸尘器</h2>
          <p>它只是质量高度集中的天体。在事件视界以内，连光也逃不出来；但在足够远的地方，它的引力与同质量的天体没有区别。太阳不会掉进黑洞，地球也不会。</p>
          <ul class="feature-list">
            <li>${icon('check', { size: 16 })}<span><b>事件视界</b>是引力临界边界，不是实体表面。</span></li>
            <li>${icon('check', { size: 16 })}<span><b>吸积盘</b>的亮光来自摩擦加热的气体。</span></li>
            <li>${icon('check', { size: 16 })}<span><b>引力波</b>让我们“听见”黑洞并合。</span></li>
          </ul>
          <div class="btn-row">
            <a class="btn btn--primary" href="${url('topics/black-holes/')}">进入黑洞专题</a>
            <a class="btn btn--ghost" href="${url('tools/black-hole/')}">${icon('play', { size: 16 })} 打开模拟器</a>
          </div>
        </div>
        <div class="feature-band__art">
          <img src="/assets/images/topics/black-holes.svg" alt="黑洞与吸积盘概念插画" width="800" height="450" loading="lazy">
        </div>
      </div>
    </div>
  </section>`;
}

function chinaSpace() {
  const list = missions.filter((m) => m.kind === 'china').slice(-5).reverse();
  return `<section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'China Space · 中国航天',
        title: '从东方红一号到天宫空间站',
        desc: '中国航天用几十年时间，走过了从第一颗卫星到长期载人空间站的道路。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('topics/china-space/')}">进入中国航天专题 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="year-strip">
        ${list
          .map(
            (m) => `<a class="year-strip__item" href="${url('topics/china-space/')}">
          <b>${m.year}</b><h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p>
        </a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>`;
}

function spaceHistory() {
  const list = missions.filter((m) => m.kind === 'human').slice(0, 6);
  return `<section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Space History · 人类航天',
        title: '不到七十年，人类走出了大气层',
        desc: '第一颗人造卫星、第一次载人飞行、第一次登月——每一步都建立在无数次失败之上。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('missions/')}">查看完整时间线 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="timeline">
        ${list.map((m) => timelineItem(m, 'var(--orange)')).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function planetsSection() {
  return `<section class="section section--alt" style="--tone:var(--cyan)">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Planets · 认识八大行星',
        title: '每一颗行星，都有自己的性格',
        desc: '岩石行星、气态巨行星与冰巨行星，环境差别巨大。数据采用公开近似值。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('planets/earth/')}">从地球开始 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="planet-grid">
        ${planets.map((p) => planetCard(p)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function scaleSection() {
  return `<section class="section">
    <div class="container">
      <div class="band">
        <div class="band__grid">
          <div>
            <p class="eyebrow">Universe Scale · 宇宙尺度</p>
            <h2>你能想象一亿倍有多大吗？</h2>
            <p>从你身边的一米，到地球、太阳系、银河系，再到可观测宇宙，每一层都跨越了惊人的数量级。用滑块一样的探索器，一层层放大。</p>
            <div class="btn-row" style="margin-top:20px">
              <a class="btn btn--primary" href="${url('tools/universe-scale/')}">${icon('scale', { size: 17 })} 打开尺度探索器</a>
              <a class="btn btn--ghost" href="${url('articles/observable-universe/')}">什么是可观测宇宙？</a>
            </div>
          </div>
          <div class="scale-ladder" aria-hidden="true">
            <div class="scale-step"><span>人体</span><b>1 m</b></div>
            <div class="scale-step"><span>城市</span><b>10 km</b></div>
            <div class="scale-step"><span>地球</span><b>1.3 万 km</b></div>
            <div class="scale-step"><span>日地距离</span><b>1.5 亿 km</b></div>
            <div class="scale-step"><span>太阳系</span><b>90 亿 km</b></div>
            <div class="scale-step"><span>银河系</span><b>10 万 光年</b></div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function probesSection() {
  const cards = [
    { slug: 'voyager', name: '旅行者 1 号', desc: '1977 年出发，2012 年进入星际空间，仍在与地球通信。', link: 'articles/voyager/' },
    { slug: 'jwst', name: '詹姆斯·韦布', desc: '红外之眼，观测早期宇宙与系外行星大气。', link: 'articles/jwst/' },
    { slug: 'hubble', name: '哈勃望远镜', desc: '在大气层之外，拍下改变人类宇宙观的深场图像。', link: 'articles/hubble/' },
    { slug: 'rover', name: '火星车', desc: '在另一颗行星上行驶，寻找古代水与生命痕迹。', link: 'articles/mars-rovers/' },
  ];
  return `<section class="section section--alt">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Probes · 太空探测器',
        title: '替人类飞向远方的机器人使者',
        desc: '它们不需要氧气和食物，可以在太空工作几十年，把数据一点点传回地球。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('topics/space-probes/')}">进入太空探测专题 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="card-grid card-grid--4">
        ${cards
          .map(
            (c) => `<a class="article-card" href="${url(c.link)}">
          <span class="article-card__media"><img src="/assets/images/probes/${c.slug}.svg" alt="${esc(c.name)}插画" width="640" height="400" loading="lazy"></span>
          <span class="article-card__body"><h3>${esc(c.name)}</h3><p class="article-card__desc">${esc(c.desc)}</p><span class="article-card__meta"><span>${icon('arrow-right', { size: 13 })}阅读文章</span></span></span>
        </a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>`;
}

function lifeSection() {
  return `<section class="section">
    <div class="container">
      <div class="feature-band">
        <div class="feature-band__art">
          <img src="/assets/images/topics/exoplanets.svg" alt="系外行星凌星观测概念插画" width="800" height="450" loading="lazy">
        </div>
        <div class="feature-band__copy">
          <p class="eyebrow">Life Beyond · 地外生命</p>
          <h2>我们在宇宙中孤单吗？</h2>
          <p>科学家已经确认了数千颗系外行星，其中一些位于宜居带。但“可能有液态水”不等于“有生命”。至今，没有任何地外生命被确认发现。</p>
          <ul class="feature-list">
            <li>${icon('check', { size: 16 })}<span>凌星法：行星经过恒星前方，让星光轻微变暗。</span></li>
            <li>${icon('check', { size: 16 })}<span>宜居带：表面可能存在液态水的温度范围。</span></li>
            <li>${icon('check', { size: 16 })}<span>生物特征信号：需要排除非生物来源后才能谨慎判断。</span></li>
          </ul>
          <div class="btn-row">
            <a class="btn btn--primary" href="${url('topics/exoplanets/')}">探索地外生命专题</a>
            <a class="btn btn--ghost" href="${url('articles/habitable-zone/')}">什么是宜居带？</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function toolsSection() {
  return `<section class="section section--alt" id="tools">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Interactive · 互动宇宙模拟器',
        title: '动手玩，才真正理解',
        desc: '8 个真正可操作的工具：拖动、调节、计算、暂停，每个都有科学说明与适用范围。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('tools/')}">全部工具 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="tool-grid">
        ${tools.map((t) => toolCard(t)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function guideSection() {
  return `<section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Stargazing · 星空观测',
        title: '今晚，就能开始的观星计划',
        desc: '不需要昂贵设备。选一个晴朗的夜晚，让眼睛适应黑暗，带上红光手电。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('astronomy-guide/')}">完整观星指南 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="guide-grid">
        <div class="guide-card">
          <h3>${icon('telescope', { size: 18 })} 第一次观星的 5 个步骤</h3>
          <ul class="guide-list">
            <li><b>1</b><span>查天气与月相：无云、少月光的夜晚更适合看暗弱天体。</span></li>
            <li><b>2</b><span>选安全地点：远离路灯，和成人一起，注意脚下与交通。</span></li>
            <li><b>3</b><span>给眼睛 20 分钟：暗适应之后，才看得见更多星星。</span></li>
            <li><b>4</b><span>先用肉眼认星座，再用双筒望远镜寻找细节。</span></li>
            <li><b>5</b><span>记录时间、地点和看到的目标，下次对照比较。</span></li>
          </ul>
        </div>
        <div class="guide-card moon-widget">
          <img src="/assets/images/planets/moon.svg" alt="月球插画" width="150" height="150" loading="lazy">
          <h3 style="margin:0">今晚的月亮是什么形状？</h3>
          <p style="font-size:.82rem;color:var(--ink-3);line-height:1.7">拖动月相模拟器里的月球，看看新月、上弦月和满月是怎样出现的。</p>
          <a class="btn btn--sm btn--cyan" href="${url('tools/moon-phases/')}">打开月相模拟器</a>
        </div>
      </div>
      <div class="data-note" style="margin-top:16px">
        ${icon('shield', { size: 14 })} 安全提醒：<strong>绝对不能用肉眼、墨镜或普通望远镜直视太阳</strong>，必须使用符合标准的太阳观测滤光片，并由成人指导。夜间观星请结伴出行。
      </div>
    </div>
  </section>`;
}

function challengeSection() {
  const q = questions[new Date().getDate() % questions.length];
  return `<section class="section section--alt">
    <div class="container">
      <div class="challenge-cta">
        <div>
          <p class="eyebrow">Daily Challenge · 每日一题</p>
          <h2>今天的问题，你能答对吗？</h2>
          <p data-daily-question>${esc(q.q)}</p>
          <div class="chips" style="margin-top:14px">
            <span class="chip">${icon('trophy', { size: 13 })} 8 个专题徽章</span>
            <span class="chip">${icon('bookmark', { size: 13 })} 收藏与阅读记录</span>
            <span class="chip">${icon('log', { size: 13 })} 本地保存，无需注册</span>
          </div>
        </div>
        <div class="challenge-cta__actions">
          <a class="btn btn--primary" href="${url('challenges/')}">${icon('quiz', { size: 17 })} 开始挑战</a>
          <a class="btn btn--ghost" href="${url('exploration-log/')}">我的探索日志</a>
        </div>
      </div>
    </div>
  </section>`;
}

function scientistsSection() {
  return `<section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'People · 科学家故事',
        title: '他们怎样读懂了宇宙',
        desc: '天文学不是一个人的成就，而是一代代人观察、计算、争论和验证的结果。',
        aside: `<a class="btn btn--sm btn--ghost" href="${url('scientists/')}">全部科学家 ${icon('arrow-right', { size: 15 })}</a>`,
      })}
      <div class="scientist-row">
        ${scientists.slice(0, 4).map((s) => personCard(s)).join('\n        ')}
      </div>
    </div>
  </section>`;
}

export function homePage() {
  const main = [
    hero(),
    todaySection(),
    solarStrip(),
    topicsSection(),
    featured(),
    blackHoleFeature(),
    chinaSpace(),
    spaceHistory(),
    planetsSection(),
    scaleSection(),
    probesSection(),
    lifeSection(),
    toolsSection(),
    guideSection(),
    challengeSection(),
    scientistsSection(),
  ].join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.cn,
    alternateName: 'SpaceWonder',
    url: SITE.origin,
    description: SITE.desc,
    inLanguage: 'zh-CN',
    publisher: { '@type': 'Organization', name: 'SpaceWonder', url: SITE.origin },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.origin}search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return layout({
    title: '奇妙宇宙探索馆 SpaceWonder · 从地球出发，探索无限宇宙',
    description: `面向中国小学 1—6 年级的宇宙探索网站：${topics.length} 大专题、${articleStats.total} 篇中文科学文章、${tools.length} 个互动模拟器，涵盖地球与月球、太阳系、恒星、星系、黑洞、中国航天与天文观测。`,
    path: '',
    section: 'home',
    bodyClass: 'page-home',
    main,
    scripts: ['/src/pages/home.js'],
    jsonLd,
  });
}

export { words, knowledgeCards };
