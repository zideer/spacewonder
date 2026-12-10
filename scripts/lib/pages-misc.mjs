/**
 * 其它页面：挑战、任务时间线、观星指南、科学家、日志、搜索、关于、家长指南、404
 */
import {
  SITE,
  url,
  esc,
  breadcrumb,
  sectionHead,
  personCard,
  timelineItem,
  icon,
  topics,
  tools,
  allArticles,
  articleStats,
  layout,
} from './site.mjs';
import { missions } from '../../src/data/missions.js';
import { scientists } from '../../src/data/scientists.js';
import { challengeCategories, questions, badges, questionsByCat } from '../../src/data/challenges.js';

/* ---------------- 挑战 ---------------- */

export function challengesPage() {
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '宇宙挑战' }])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/stars.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">Challenge</span>
        <h1>宇宙知识挑战</h1>
        <p class="page-hero__desc">每天一题，或者选择一个专题连续作答。答完即时看解析，成绩只保存在你的浏览器里，不需要注册。</p>
        <div class="page-hero__meta">
          <span class="badge badge--gold">${questions.length} 道题</span>
          <span class="badge badge--soft">${challengeCategories.length} 个专题</span>
          <span class="badge badge--glass">${badges.length} 枚徽章</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container quiz-shell">
      <div class="quiz-start" id="quiz-start">
        <p class="eyebrow" style="justify-content:center">Daily · 每日一题</p>
        <h2 id="daily-question">今天的问题是……</h2>
        <p id="daily-explain" class="muted" style="font-size:.85rem">点击开始，选择一个答案，马上看到解析。</p>
        <div class="btn-row" style="justify-content:center">
          <button class="btn btn--primary" type="button" data-start="daily">开始今日挑战</button>
          <button class="btn btn--ghost" type="button" data-start="random">随机 8 题</button>
        </div>
        <div class="stat-row" style="margin-top:26px">
          <div class="stat-box"><b>${questions.length}</b><span>题库题目</span></div>
          <div class="stat-box"><b>${challengeCategories.length}</b><span>专题分类</span></div>
          <div class="stat-box"><b>${badges.length}</b><span>探索徽章</span></div>
          <div class="stat-box"><b data-log-quiz>0</b><span>已完成挑战</span></div>
        </div>
      </div>
      <div class="quiz-panel" id="quiz-panel" hidden></div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      ${sectionHead({ eyebrow: 'Topics · 分类挑战', title: '选一个专题，连续作答', desc: '每个专题包含 6—10 道题，答错会给出解释。', aside: '<a class="btn btn--sm btn--ghost" href="' + url('exploration-log/') + '">查看我的徽章</a>' })}
      <div class="challenge-grid">
        ${challengeCategories
          .map(
            (c) => `<button class="challenge-card" type="button" data-start="cat" data-cat="${c.slug}" style="text-align:left">
          <span class="challenge-card__icon">${icon(c.icon, { size: 22 })}</span>
          <span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><span class="challenge-card__meta">${questionsByCat(c.slug).length} 道题 · 点击开始</span></span>
        </button>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead({ eyebrow: 'Badges · 探索徽章', title: '收集你的宇宙探索徽章', desc: '徽章根据阅读记录与挑战成绩自动点亮，全部保存在本机。' })}
      <div class="badge-grid" style="max-width:760px">
        ${badges
          .map(
            (b) => `<div class="badge-item" data-badge="${b.slug}">
          <span class="badge-item__icon">${icon(b.icon, { size: 18 })}</span>
          <span><b>${esc(b.name)}</b><span>${esc(b.hint)}</span></span>
          <span class="badge-item__state" data-badge-state style="margin-left:auto;font-size:.66rem;color:var(--ink-4)">未完成</span>
        </div>`
          )
          .join('\n        ')}
      </div>
      <p class="muted" style="margin-top:16px;font-size:.78rem">提示：阅读文章、打开工具、完成挑战都会记录在本机 localStorage 中，清除浏览器数据后会重置。</p>
    </div>
  </section>`;

  return layout({
    title: `宇宙知识挑战 · ${SITE.cn}`,
    description: `每天一道天文题，或选择行星、黑洞、航天历史、中国航天、天文观测、宇宙奥秘专题连续作答。共 ${questions.length} 道题，附详细解析。`,
    path: 'challenges/',
    section: 'challenges',
    main,
    scripts: ['/src/pages/quiz.js'],
  });
}

/* ---------------- 任务时间线 ---------------- */

export function missionsPage() {
  const human = missions.filter((m) => m.kind === 'human');
  const china = missions.filter((m) => m.kind === 'china');
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '航天任务时间线' }])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/space-history.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">Timeline</span>
        <h1>航天任务时间线</h1>
        <p class="page-hero__desc">从 1957 年第一颗人造卫星，到空间站、火星车与月背采样。每条记录都标注了机构与年份，未来计划会明确写成“计划”。</p>
        <div class="page-hero__meta">
          <span class="badge badge--gold">${missions.length} 个关键节点</span>
          <span class="badge badge--soft">中国航天 ${china.length} 项</span>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container page-timeline">
      <nav class="page-timeline__nav" aria-label="时间线章节">
        <a href="#human">人类航天</a>
        <a href="#china">中国航天</a>
        <a href="#reading">延伸阅读</a>
      </nav>
      <div>
        <h2 id="human" style="font-size:1.4rem;margin-bottom:16px">人类航天探索</h2>
        <div class="timeline">
          ${human.map((m) => timelineItem(m, 'var(--orange)')).join('\n          ')}
        </div>
        <h2 id="china" style="font-size:1.4rem;margin:34px 0 16px">中国航天探索</h2>
        <div class="timeline">
          ${china.map((m) => timelineItem(m, '#E05A63')).join('\n          ')}
        </div>
        <div id="reading" style="margin-top:36px">
          ${sectionHead({ eyebrow: 'Read', title: '深入了解这些任务', desc: '时间线给你顺序，文章给你细节。' })}
          <div class="article-list">
            ${allArticles
              .filter((a) => ['space-history', 'china-space'].includes(a.topic))
              .slice(0, 8)
              .map(
                (a) => `<a class="article-list__item" href="${url(`articles/${a.slug}/`)}">
              <img src="${a.cover}" alt="" width="68" height="52" loading="lazy">
              <span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></span>
            </a>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>
  </section>`;

  return layout({
    title: `航天任务时间线 · ${SITE.cn}`,
    description: '人类航天与中国航天的关键节点时间线：斯普特尼克、加加林、阿波罗登月、东方红一号、神舟、天宫、嫦娥、天问与北斗。',
    path: 'missions/',
    section: 'china',
    main,
  });
}

/* ---------------- 观星指南 ---------------- */

export function astronomyGuidePage() {
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '观星入门指南' }])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/astronomy.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">Guide</span>
        <h1>第一次观星，从这里开始</h1>
        <p class="page-hero__desc">你不需要昂贵的望远镜。一个晴朗的夜晚、一双适应了黑暗的眼睛，加上一点耐心，就能看到月球环形山、木星的卫星和银河的暗带。</p>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container doc-page">
      <h2>一、出发前：三个准备</h2>
      <ul>
        <li><strong>查天气和月相：</strong>晴天、少云；满月前后月光太亮，不适合看暗弱星体。</li>
        <li><strong>选安全地点：</strong>远离路灯的空旷处，和成人一起，避开马路与水域。</li>
        <li><strong>带对东西：</strong>保暖衣物、红光手电、星图或手机星图应用、坐垫。不要带需要明火的设备。</li>
      </ul>
      <h2>二、给眼睛 20 分钟</h2>
      <p>从明亮的房间走到户外，眼睛需要约 20—30 分钟适应黑暗。这期间不要看手机屏幕，尽量用红光手电照明。适应之后，你能看到的星星会多出好几倍。</p>
      <h2>三、用肉眼认识天空</h2>
      <h3>找北极星</h3>
      <p>先找到北斗七星（大熊座的一部分），把斗口两颗星连线，朝斗口方向延长约 5 倍，就能找到北极星。它几乎不动，可以帮助你确认方向。</p>
      <h3>看月球</h3>
      <p>用双筒望远镜看月球，最好选上弦月或下弦月前后。这时太阳斜照，环形山的影子最长，立体感最强。满月时反而太平，细节不明显。</p>
      <h3>看行星</h3>
      <p>行星通常比恒星亮，而且位置会在几周内明显变化。木星的四大卫星用普通双筒望远镜就能看到几个小亮点；土星环需要至少 20—30 倍放大。</p>
      <h2>四、安全红线</h2>
      <div class="doc-note">
        <strong>绝对不要用肉眼、墨镜、相机或普通望远镜直视太阳。</strong>这可能造成永久性视网膜损伤。太阳观测必须使用符合标准的太阳滤光片（安装在物镜前端，而不是目镜端），并由成人指导。不要用自制滤光材料。
      </div>
      <h2>五、记录你的观测</h2>
      <p>准备一个小本子，记录日期、时间、地点、天气、看到的对象和你的问题。天文学研究就是这样开始的：先记录，再比较，再解释。</p>
      <h2>六、推荐工具与文章</h2>
      <div class="article-list">
        ${allArticles
          .filter((a) => a.topic === 'astronomy')
          .slice(0, 8)
          .map(
            (a) => `<a class="article-list__item" href="${url(`articles/${a.slug}/`)}">
          <img src="${a.cover}" alt="" width="68" height="52" loading="lazy">
          <span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></span>
        </a>`
          )
          .join('')}
      </div>
      <div class="btn-row" style="margin-top:22px">
        <a class="btn btn--primary" href="${url('tools/moon-phases/')}">${icon('moon', { size: 16 })} 月相模拟器</a>
        <a class="btn btn--ghost" href="${url('tools/universe-scale/')}">${icon('scale', { size: 16 })} 宇宙尺度</a>
      </div>
    </div>
  </section>`;

  return layout({
    title: `观星入门指南 · ${SITE.cn}`,
    description: '适合小学生的天文观测入门：如何选择地点、使用星图、寻找北极星、观察月球与行星，以及太阳观测的安全红线。',
    path: 'astronomy-guide/',
    section: 'astronomy',
    main,
  });
}

/* ---------------- 科学家 ---------------- */

export function scientistsPage() {
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '科学家故事' }])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/stars.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">People</span>
        <h1>他们怎样读懂了宇宙</h1>
        <p class="page-hero__desc">从伽利略的望远镜到薇拉·鲁宾的星系旋转曲线，天文学的每一次进步，都来自观察、计算、质疑与验证。</p>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="article-list" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:16px">
        ${scientists
          .map(
            (s) => `<article class="article-list__item" style="display:block;padding:22px">
          <div class="person-card__top">
            <span class="person-card__avatar">${icon(s.art, { size: 24 })}</span>
            <div><h3 style="font-size:1.05rem">${esc(s.name)}</h3><span class="person-card__years">${esc(s.years)} · ${esc(s.country)}</span></div>
          </div>
          <p style="font-size:.86rem;line-height:1.85;color:var(--ink-2);margin:8px 0 12px">${esc(s.intro)}</p>
          <div class="chips" style="margin-bottom:12px">${s.contribution.map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div>
          <p style="font-size:.76rem;line-height:1.7;color:var(--ink-4);padding-top:10px;border-top:1px solid var(--line)">${icon('info', { size: 13 })} ${esc(s.caution)}</p>
        </article>`
          )
          .join('\n        ')}
      </div>
      <p class="muted" style="margin-top:20px;font-size:.8rem">人物介绍以公开史料为基础，重点呈现他们“如何工作”，而不是把科学发现归功于单个人。现代天文学几乎全部由大型团队完成。</p>
    </div>
  </section>`;

  return layout({
    title: `科学家故事 · ${SITE.cn}`,
    description: '伽利略、牛顿、埃德温·哈勃、薇拉·鲁宾、卡尔·萨根、钱学森、孙家栋、王亚平、霍金等科学家的故事与科学贡献。',
    path: 'scientists/',
    section: 'scientists',
    main,
  });
}

/* ---------------- 探索日志 ---------------- */

export function logPage() {
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '我的探索日志' }])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/galaxies.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">My Log</span>
        <h1>我的宇宙探索日志</h1>
        <p class="page-hero__desc">阅读记录、收藏、专题进度与挑战成绩，全部保存在这台设备的浏览器里。不需要注册，也不会上传到任何服务器。</p>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container log-layout" data-log-page>
      <div style="display:grid;gap:18px">
        <div class="log-panel">
          <div class="log-stat-row">
            <div class="log-stat"><b data-log-read>0</b><span>篇文章读过</span></div>
            <div class="log-stat"><b data-log-fav>0</b><span>篇收藏</span></div>
            <div class="log-stat"><b data-log-topics>0</b><span>个专题</span></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:.76rem;color:var(--ink-3);margin-bottom:6px">
            <span>专题探索进度</span><span data-log-progress-label>0 / 12 个专题</span>
          </div>
          <div class="progress-track"><i data-log-progress></i></div>
          <p class="muted" style="font-size:.74rem;margin-top:10px">读过的专题越多，进度越接近 100%。点开任意专题下的文章都会计入进度。</p>
        </div>
        <div class="log-panel">
          <h2>最近阅读</h2>
          <div data-history-list style="display:grid;gap:8px"></div>
        </div>
        <div class="log-panel">
          <h2>我的收藏</h2>
          <div data-fav-list style="display:grid;gap:8px"></div>
        </div>
      </div>
      <aside style="display:grid;gap:16px">
        <div class="log-panel">
          <h2>探索徽章</h2>
          <div class="badge-grid">
            ${badges
              .map(
                (b) => `<div class="badge-item" data-badge="${b.slug}">
              <span class="badge-item__icon">${icon(b.icon, { size: 17 })}</span>
              <span><b>${esc(b.name)}</b><span data-badge-state>未完成</span></span>
            </div>`
              )
              .join('\n            ')}
          </div>
        </div>
        <div class="log-panel">
          <h2>挑战成绩</h2>
          <div class="log-stat-row" style="grid-template-columns:1fr">
            <div class="log-stat"><b data-log-quiz>0</b><span>次挑战已完成</span></div>
          </div>
          <a class="btn btn--sm btn--primary btn--block" href="${url('challenges/')}">去完成一次挑战</a>
        </div>
        <div class="log-panel">
          <h2>说明</h2>
          <p style="font-size:.78rem;line-height:1.8;color:var(--ink-3)">这些记录使用浏览器本地存储（localStorage），换设备或清除浏览数据后会丢失。本站不收集儿童的个人信息。</p>
        </div>
      </aside>
    </div>
  </section>`;

  return layout({
    title: `我的探索日志 · ${SITE.cn}`,
    description: '查看你在奇妙宇宙探索馆的阅读记录、收藏文章、专题进度与挑战成绩。全部保存在本地浏览器，无需注册。',
    path: 'exploration-log/',
    section: 'log',
    main,
  });
}

/* ---------------- 搜索 ---------------- */

export function searchPage() {
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '搜索' }])}
  <section class="section">
    <div class="container">
      <p class="eyebrow">Search</p>
      <h1 style="font-size:clamp(1.8rem,3.4vw,2.5rem);margin-bottom:10px">搜索宇宙知识</h1>
      <p class="muted" style="margin-bottom:22px">在 ${articleStats.total} 篇文章、${topics.length} 个专题与 ${tools.length} 个工具中查找。</p>
      <form class="search-page__form" role="search" id="search-page-form">
        ${icon('search', { size: 18 })}
        <input type="search" id="search-page-input" placeholder="输入关键词，例如：黑洞、嫦娥、光年、土星" aria-label="搜索关键词" autocomplete="off">
        <button class="btn btn--primary" type="submit">搜索</button>
      </form>
      <div id="search-page-results" class="search-result-list"></div>
      <div id="search-page-empty" class="filter-empty" hidden>输入关键词开始搜索。</div>
      <div class="chips" style="margin-top:24px">
        ${['月球', '黑洞', '嫦娥', '光年', '土星', '宇航员', '大爆炸', '望远镜'].map((k) => `<a class="chip" href="${url(`search/?q=${encodeURIComponent(k)}`)}">${k}</a>`).join('')}
      </div>
    </div>
  </section>`;

  return layout({
    title: `搜索 · ${SITE.cn}`,
    description: '搜索奇妙宇宙探索馆的全部文章、专题、行星页面和互动工具。',
    path: 'search/',
    section: 'search',
    main,
    scripts: ['/src/pages/search.js'],
    noindex: true,
  });
}

/* ---------------- 关于 ---------------- */

export function aboutPage() {
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '关于本站' }])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/hero/hero-space.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">About</span>
        <h1>关于奇妙宇宙探索馆</h1>
        <p class="page-hero__desc">一个面向中国小学 1—6 年级学生的中文宇宙探索网站。${articleStats.total} 篇文章、12 个专题、8 个互动模拟器，全部免费，不投放广告，不收集个人信息。</p>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container doc-page">
      <h2 id="accuracy">科学准确性说明</h2>
      <p>本站把内容分成四类，并尽量在文章里明确标注：</p>
      <ul>
        <li><strong>观测事实：</strong>有明确观测或实验证据支持，例如月球有环形山、木星有大红斑。</li>
        <li><strong>科学模型：</strong>目前最能解释观测的理论框架，例如恒星演化模型、大爆炸宇宙学。</li>
        <li><strong>待解决问题：</strong>科学家仍在研究的问题，例如暗物质的本质、宇宙早期的细节。</li>
        <li><strong>假说与设想：</strong>尚未获得确认的想法，例如多重宇宙、霍金辐射的观测验证。</li>
      </ul>
      <div class="doc-note">数据采用公开近似值，并标注“约”。涉及航天任务日期与结果时，以中国国家航天局、NASA、ESA 等机构的公开信息为准。若发现错误，欢迎通过 GitHub 仓库提出。</div>

      <h2 id="images">图片与插画政策</h2>
      <p>本站所有图片都是本地文件，没有任何远程图片依赖。插画由项目脚本程序化生成，属于原创示意图，不是真实天文照片，也不冒充真实摄影。图片来源、授权与用途记录在 <code>src/data/image-sources.json</code> 中。</p>
      <p>我们不会把艺术家想象图标注成“实拍照片”。如果未来引入 NASA、ESA 等机构的真实图像，会逐张记录来源、作者、授权与使用限制。</p>

      <h2 id="privacy">隐私与儿童安全</h2>
      <ul>
        <li>不要求注册，不收集姓名、学校、地址、电话等个人信息。</li>
        <li>收藏、阅读记录与挑战成绩只保存在浏览器本地（localStorage），可随时清除。</li>
        <li>不使用广告追踪代码，不自动播放音频。</li>
        <li>不提供危险实验配方；太阳观测必须使用专业设备并由成人陪同。</li>
      </ul>

      <h2 id="tech">技术说明</h2>
      <p>网站使用 Vite 构建静态多页面站点，原生 JavaScript、CSS 与 SVG 实现交互，无前端框架依赖。所有模拟器都在浏览器本地运行，不上传数据。站点部署在 GitHub Pages 上，子页面可以直接访问和刷新。</p>

      <h2 id="sources">主要资料来源</h2>
      <ul>
        <li>NASA Science：行星、恒星、黑洞、宇宙学与任务资料</li>
        <li>欧洲空间局（ESA）：空间科学与探测器任务</li>
        <li>国际天文学联合会（IAU）：天体命名与分类</li>
        <li>中国国家航天局、中国载人航天工程办公室：中国航天任务公开信息</li>
        <li>中国科学院国家天文台等公开科普资料</li>
      </ul>
      <p style="margin-top:16px"><a class="btn btn--ghost btn--sm" href="${SITE.repo}" rel="noopener">${icon('external', { size: 14 })} 在 GitHub 上查看项目</a></p>
    </div>
  </section>`;

  return layout({
    title: `关于本站 · ${SITE.cn}`,
    description: '奇妙宇宙探索馆的项目说明、科学准确性原则、图片与插画政策、隐私与儿童安全说明，以及主要资料来源。',
    path: 'about/',
    section: 'about',
    main,
  });
}

/* ---------------- 家长与教师 ---------------- */

export function parentsPage() {
  const main = `${breadcrumb([{ label: '首页', href: url('') }, { label: '家长与教师指南' }])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/space-life.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">For Adults</span>
        <h1>家长与教师指南</h1>
        <p class="page-hero__desc">怎样陪孩子使用这个网站，怎样判断内容难度，哪些主题需要成人陪同，以及本站如何处理儿童隐私。</p>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container doc-page">
      <h2>一、按年级选择内容</h2>
      <ul>
        <li><strong>1—2 年级：</strong>建议从「地球与月球」「太阳系大冒险」「太空生活」开始，配合图片和模拟器。每篇 5 分钟左右。</li>
        <li><strong>3—4 年级：</strong>可以阅读恒星、航天史、中国航天与天文观测文章，开始使用星图和双筒望远镜。</li>
        <li><strong>5—6 年级：</strong>适合黑洞、宇宙学与系外行星内容，可以讨论“事实、模型与假说”的区别。</li>
      </ul>
      <p>每篇文章都标注了建议年级与阅读时长，但这些只是参考，孩子的兴趣比年级更重要。</p>

      <h2>二、关于科学准确性</h2>
      <p>本站刻意避免把猜测写成事实：光年是距离单位；四季由地轴倾斜造成；月相不是地球影子；黑洞不是吸尘器；暗物质与暗能量的本质仍未确定；地外生命尚未确认发现；大爆炸不是“在某个地点发生的爆炸”。如果孩子在其他地方看到相反说法，可以把这些文章当作讨论材料。</p>

      <h2>三、安全提醒</h2>
      <div class="doc-note">
        <strong>太阳观测：</strong>绝不允许孩子裸眼直视太阳，也不能用墨镜、普通望远镜、相机或自制滤光片。必须使用符合标准的太阳观测设备，并由成人全程指导。<br><br>
        <strong>夜间观星：</strong>请结伴出行，选择安全、熟悉的地点，带好照明与保暖衣物，注意交通与地形。<br><br>
        <strong>不要在家尝试：</strong>自制火箭发动机、使用易燃推进剂、拆解电池或高压设备。网站中的火箭实验室是电脑模拟，不是制作指南。
      </div>

      <h2>四、关于学习记录与隐私</h2>
      <p>本站不要求注册，不收集姓名、学校、地址、联系方式等个人信息。收藏、阅读记录与挑战成绩保存在浏览器 localStorage 中，仅用于显示“我的探索日志”。清除浏览器数据即可删除。网站不使用广告或行为追踪代码。</p>

      <h2>五、课堂使用建议</h2>
      <ul>
        <li>用「太阳系互动探索器」做 10 分钟导入，让学生比较行星的公转周期。</li>
        <li>用「月相模拟器」让学生先预测、再验证月相顺序。</li>
        <li>用「行星重量计算器」区分质量与重量，这是常见的物理前概念。</li>
        <li>用「宇宙尺度探索器」建立数量级直觉，再讨论“可观测宇宙不等于整个宇宙”。</li>
        <li>读完后用「宇宙挑战」做形成性评价，解析比分数更重要。</li>
      </ul>

      <h2>六、内容边界</h2>
      <p>本站不提供：恐怖或惊悚内容、未经证实的外星人传闻、危险的化学或推进剂配方、需要收集儿童个人信息的活动、付费或诱导消费功能。若发现不适宜内容，请通过 GitHub 仓库反馈。</p>
    </div>
  </section>`;

  return layout({
    title: `家长与教师指南 · ${SITE.cn}`,
    description: '陪伴孩子使用奇妙宇宙探索馆的指南：按年级选内容、科学准确性说明、太阳观测与夜间观星安全、儿童隐私与课堂使用建议。',
    path: 'for-parents/',
    section: 'parents',
    main,
  });
}

/* ---------------- 404 ---------------- */

export function notFoundPage() {
  const main = `<div class="container error-page">
    <div class="error-page__code">404</div>
    <h1>这个坐标上没有天体</h1>
    <p>你访问的页面不存在，可能已经被移动或拼写有误。</p>
    <div class="btn-row" style="justify-content:center">
      <a class="btn btn--primary" href="${url('')}">${icon('home', { size: 16 })} 返回首页</a>
      <a class="btn btn--ghost" href="${url('topics/')}">浏览全部专题</a>
      <a class="btn btn--ghost" href="${url('search/')}">搜索内容</a>
    </div>
  </div>`;

  return layout({
    title: `页面未找到 · ${SITE.cn}`,
    description: '页面不存在。返回奇妙宇宙探索馆首页，继续探索宇宙。',
    path: '404.html',
    main,
    noindex: true,
  });
}
