/**
 * 互动工具页面
 */
import {
  SITE,
  url,
  esc,
  breadcrumb,
  sectionHead,
  toolCard,
  icon,
  tools,
  articlesByTopic,
  layout,
} from './site.mjs';

function pageHead(t) {
  return `${breadcrumb([
    { label: '首页', href: url('') },
    { label: '互动工具', href: url('tools/') },
    { label: t.title },
  ])}
  <div class="container tool-head">
    <div>
      <span class="badge badge--soft">工具 ${t.num} · ${esc(t.tags.join(' · '))}</span>
      <h1>${esc(t.title)}</h1>
      <p>${esc(t.desc)}</p>
      <div class="tool-head__meta">
        <span class="badge badge--glass">${icon('users', { size: 13 })} ${t.grade[0]}–${t.grade[1]} 年级</span>
        <span class="badge badge--glass">${icon('clock', { size: 13 })} ${t.minutes} 分钟</span>
        <span class="badge badge--glass">${icon('spark', { size: 13 })} 可实际操作</span>
      </div>
    </div>
    <a class="btn btn--sm btn--ghost" href="${url('tools/')}">${icon('grid', { size: 15 })} 全部工具</a>
  </div>`;
}

function explainer(t, blocks) {
  return `<div class="tool-explainer">
    ${blocks
      .map(
        (b) => `<div class="explainer-card">
      <h3>${icon(b.icon, { size: 16 })} ${esc(b.title)}</h3>
      ${b.list ? `<ul>${b.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(b.text)}</p>`}
    </div>`
      )
      .join('\n    ')}
  </div>
  <div class="tool-note" style="margin-top:18px">${icon('info', { size: 14 })} <strong>使用说明：</strong>${esc(t.note)}</div>`;
}

function solarSystem() {
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage solar-stage">
      <span class="tool-stage__badge">示意图 · 轨道距离与星球大小不是真实比例</span>
      <svg id="solar-canvas" viewBox="0 0 1000 560" role="img" aria-label="太阳系行星运行示意图"></svg>
      <p class="tool-stage__hint">点击行星查看资料 · 用下面的滑块调节公转速度</p>
    </div>
    <div class="tool-panel">
      <div class="solar-info" id="solar-info">
        <div class="solar-info__head">
          <img src="/assets/images/planets/earth.svg" alt="" width="46" height="46">
          <div><h3>地球</h3><span>EARTH · 岩石行星</span></div>
        </div>
        <p class="solar-info__desc">地球是太阳系第三颗行星，也是目前已知唯一拥有生命的星球。</p>
        <div class="solar-info__facts">
          <div><span>直径</span><b>约 12,742 千米</b></div>
          <div><span>与太阳平均距离</span><b>约 1.496 亿千米</b></div>
          <div><span>公转周期</span><b>365.25 天</b></div>
          <div><span>自转周期</span><b>23 小时 56 分</b></div>
          <div><span>已知卫星</span><b>1 颗</b></div>
        </div>
      </div>
      <div class="control">
        <label class="control__label" for="solar-speed">公转速度 <output id="solar-speed-out">1.0×</output></label>
        <input id="solar-speed" type="range" min="0" max="3" step="0.1" value="1">
        <span class="control__hint">速度只改变演示节奏，不代表真实公转速度。</span>
      </div>
      <div class="btn-row">
        <button class="btn btn--sm btn--cyan" type="button" id="solar-toggle">${icon('pause', { size: 15 })} 暂停动画</button>
        <button class="btn btn--sm btn--ghost" type="button" id="solar-reset">${icon('refresh', { size: 15 })} 重置</button>
      </div>
      <div class="solar-planet-picker" id="solar-picker" aria-label="选择行星"></div>
    </div>
  </div>`;
}

function universeScale() {
  const levels = [
    ['人体', '1 米', '你伸开手臂的长度'],
    ['城市', '10 千米', '骑车半小时的距离'],
    ['地球', '12,742 千米', '我们居住的星球直径'],
    ['月球轨道', '38.4 万千米', '光走 1.3 秒'],
    ['太阳', '139 万千米', '可装下约 130 万个地球'],
    ['日地距离', '1.496 亿千米', '1 天文单位'],
    ['太阳系', '约 90 亿千米', '以海王星轨道为界'],
    ['奥尔特云', '约 1 光年', '理论推测的彗星家园'],
    ['银河系', '约 10 万光年', '太阳在猎户臂'],
    ['本星系群', '约 1,000 万光年', '包含银河系与仙女座'],
    ['可观测宇宙', '约 930 亿光年', '光有时间走到的范围'],
  ];
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage scale-stage">
      <span class="tool-stage__badge">尺度示意 · 每一层跨度差异巨大</span>
      <div class="scale-visual" id="scale-visual">
        <span class="scale-visual__ring" id="scale-ring"></span>
        <div class="scale-visual__core">
          <div><b id="scale-name">地球</b><span id="scale-size">12,742 千米</span><small id="scale-note">我们居住的星球直径</small></div>
        </div>
      </div>
      <p class="tool-stage__hint">点击下方任意一层，或使用上/下一层按钮逐步放大</p>
    </div>
    <div class="tool-panel">
      <h2>探索层级</h2>
      <div class="scale-levels" id="scale-levels">
        ${levels.map((l, i) => `<button type="button" data-level="${i}" aria-pressed="${i === 2 ? 'true' : 'false'}">${esc(l[0])}</button>`).join('')}
      </div>
      <div class="btn-row">
        <button class="btn btn--sm btn--ghost" type="button" id="scale-prev">${icon('minus', { size: 14 })} 缩小一层</button>
        <button class="btn btn--sm btn--cyan" type="button" id="scale-next">放大一层 ${icon('plus', { size: 14 })}</button>
      </div>
      <div class="scale-compare" id="scale-compare">
        <div><span>与上一层的跨度比</span><b>—</b></div>
        <div><span>光通过这一层需要</span><b>—</b></div>
      </div>
      <div class="tool-note">从 1 米到 930 亿光年，跨度约为 10²⁷ 倍。这正是宇宙尺度最难想象的地方。</div>
    </div>
  </div>`;
}

function blackHole() {
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage bh-stage">
      <span class="tool-stage__badge">概念性教学可视化 · 非广义相对论数值模拟</span>
      <canvas id="bh-canvas" role="img" aria-label="黑洞、事件视界与吸积盘的概念示意"></canvas>
      <p class="tool-stage__hint">拖动滑块改变黑洞质量与观察角度</p>
    </div>
    <div class="tool-panel">
      <h2>参数</h2>
      <div class="control">
        <label class="control__label" for="bh-mass">黑洞质量 <output id="bh-mass-out">10 倍太阳质量</output></label>
        <input id="bh-mass" type="range" min="3" max="100" step="1" value="10">
        <span class="control__hint">恒星级黑洞通常为几倍到几十倍太阳质量。</span>
      </div>
      <div class="control">
        <label class="control__label" for="bh-angle">观察角度 <output id="bh-angle-out">18°</output></label>
        <input id="bh-angle" type="range" min="0" max="60" step="1" value="18">
        <span class="control__hint">角度越大，吸积盘看起来越“张开”。</span>
      </div>
      <div class="control">
        <label class="control__label" for="bh-glow">吸积盘亮度 <output id="bh-glow-out">100%</output></label>
        <input id="bh-glow" type="range" min="30" max="160" step="5" value="100">
      </div>
      <div class="readout">
        <div class="readout__item"><span>事件视界直径</span><b id="bh-r">约 60 km</b></div>
        <div class="readout__item"><span>质量</span><b id="bh-m">10 M☉</b></div>
        <div class="readout__item readout__item--wide"><span>说明</span><b style="font-size:.72rem;color:var(--ink-3);font-weight:400;line-height:1.5">事件视界半径与质量成正比，图中大小经过放大以便观察。</b></div>
      </div>
      <div class="tool-legend">
        <span><i style="--c:#FFD56A"></i>事件视界</span>
        <span><i style="--c:#FF9C65"></i>吸积盘</span>
        <span><i style="--c:#7666C5"></i>弯曲光线</span>
      </div>
      <div class="tool-note">黑洞本身不发光。你看到的亮环，是周围气体被加热后发出的光，以及被引力弯折的背景星光。</div>
    </div>
  </div>`;
}

function rocketLab() {
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage rocket-stage">
      <span class="tool-stage__badge">简化教学模型 · 非真实飞行预测</span>
      <canvas id="rocket-canvas" role="img" aria-label="火箭发射模拟"></canvas>
      <p class="tool-stage__hint">按“点火发射”，观察加速度与高度的变化</p>
    </div>
    <div class="tool-panel">
      <h2>火箭参数</h2>
      <div class="control">
        <label class="control__label" for="rk-mass">火箭质量 <output id="rk-mass-out">500 吨</output></label>
        <input id="rk-mass" type="range" min="100" max="3000" step="50" value="500">
      </div>
      <div class="control">
        <label class="control__label" for="rk-thrust">发动机推力 <output id="rk-thrust-out">7,000 千牛</output></label>
        <input id="rk-thrust" type="range" min="1000" max="20000" step="250" value="7000">
        <span class="control__hint">土星五号第一级总推力约 34,000 千牛。</span>
      </div>
      <div class="control">
        <label class="control__label" for="rk-burn">燃烧时间 <output id="rk-burn-out">160 秒</output></label>
        <input id="rk-burn" type="range" min="20" max="300" step="10" value="160">
      </div>
      <div class="control">
        <label class="control__label" for="rk-drag">空气阻力系数 <output id="rk-drag-out">0.30</output></label>
        <input id="rk-drag" type="range" min="0" max="1" step="0.05" value="0.3">
      </div>
      <div class="gauge-row">
        <div class="gauge"><span>加速度</span><b id="rk-acc">0.0 g</b></div>
        <div class="gauge"><span>高度</span><b id="rk-alt">0 km</b></div>
        <div class="gauge"><span>速度</span><b id="rk-vel">0 m/s</b></div>
      </div>
      <div class="btn-row">
        <button class="btn btn--sm btn--primary" type="button" id="rk-launch">${icon('play', { size: 15 })} 点火发射</button>
        <button class="btn btn--sm btn--ghost" type="button" id="rk-reset">${icon('refresh', { size: 15 })} 重置</button>
      </div>
      <div class="tool-note">模型只考虑推力、重力与简化阻力，忽略大气密度变化、级间分离等真实因素。它的用途是理解“推力—质量—加速度”的关系。</div>
    </div>
  </div>`;
}

function moonPhases() {
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage moon-stage">
      <span class="tool-stage__badge">俯视示意 · 不是真实比例</span>
      <svg id="moon-canvas" viewBox="0 0 900 520" role="img" aria-label="太阳、地球与月球的相对位置及月相"></svg>
      <p class="tool-stage__hint">拖动月球（或使用下方滑块），看看从地球看到的月相</p>
    </div>
    <div class="tool-panel">
      <h2>月相</h2>
      <div class="control">
        <label class="control__label" for="moon-angle">月球轨道位置 <output id="moon-angle-out">0°</output></label>
        <input id="moon-angle" type="range" min="0" max="360" step="1" value="0">
      </div>
      <div class="moon-phase-label" id="moon-phase-name">新月</div>
      <p class="moon-phase-desc" id="moon-phase-desc">月球位于地球和太阳之间，被照亮的一面背对地球，我们几乎看不到它。</p>
      <div class="moon-timeline" id="moon-timeline">
        ${['新月', '娥眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月']
          .map((n, i) => `<button type="button" data-phase="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">${n}</button>`)
          .join('')}
      </div>
      <div class="tool-note">月相变化是因为我们看到月球被太阳照亮部分的比例在变，<strong>不是地球的影子遮住了月球</strong>。地球的影子造成的是月食。</div>
    </div>
  </div>`;
}

function planetWeight() {
  const bodies = [
    ['moon', '月球', 1.62],
    ['mercury', '水星', 3.7],
    ['venus', '金星', 8.87],
    ['mars', '火星', 3.71],
    ['jupiter', '木星', 24.79],
    ['saturn', '土星', 10.44],
    ['uranus', '天王星', 8.69],
    ['neptune', '海王星', 11.15],
    ['pluto', '冥王星', 0.62],
  ];
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage weight-stage">
      <span class="tool-stage__badge">重力数据为公开平均值</span>
      <div class="weight-result">
        <span>你在地球上的质量是 <b id="w-mass" style="display:inline;font-size:1.1rem;color:var(--ink)">40 千克</b>，在<strong id="w-body-name">月球</strong>上的重量约为</span>
        <b id="w-result">6.5 千克力</b>
        <small id="w-note">质量不变，改变的是重力加速度</small>
      </div>
      <div class="weight-bars" id="weight-bars"></div>
    </div>
    <div class="tool-panel">
      <h2>输入你的数据</h2>
      <div class="control">
        <label class="control__label" for="w-input">地球上的体重（千克）</label>
        <input id="w-input" class="control-num" type="number" min="1" max="200" step="0.5" value="40" inputmode="decimal">
        <span class="control__hint">这里输入的是“千克”，日常说体重 40 千克，物理上指质量。</span>
      </div>
      <div class="body-picker" id="body-picker">
        ${bodies
          .map(
            ([slug, name, g], i) => `<button type="button" data-body="${slug}" data-g="${g}" aria-pressed="${i === 0 ? 'true' : 'false'}">
          <img src="/assets/images/planets/${slug}.svg" alt="" width="34" height="34">${name}
        </button>`
          )
          .join('')}
      </div>
      <div class="tool-note"><strong>质量和重量不是一回事。</strong>质量是物质多少，单位千克，不随地点改变；重量是重力对物体的作用力，单位牛顿（或千克力）。在月球上你“变轻”了，但身体里的物质一点没少。</div>
    </div>
  </div>`;
}

function starLife() {
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage star-stage">
      <span class="tool-stage__badge">典型演化路径 · 现实情况更复杂</span>
      <div class="star-track" id="star-track"></div>
      <div class="star-detail" id="star-detail">
        <h3>选择一颗恒星的初始质量</h3>
        <p>恒星的一生与它的质量密切相关。拖动右侧滑块，看看不同质量的恒星会走向什么结局。</p>
      </div>
      <div class="star-outcome" id="star-outcome"></div>
    </div>
    <div class="tool-panel">
      <h2>初始质量</h2>
      <div class="control">
        <label class="control__label" for="star-mass">质量（太阳质量） <output id="star-mass-out">1.0 M☉</output></label>
        <input id="star-mass" type="range" min="0.1" max="40" step="0.1" value="1">
        <span class="control__hint">太阳为 1 M☉。质量越大，寿命越短、结局越剧烈。</span>
      </div>
      <div class="readout">
        <div class="readout__item"><span>大致寿命</span><b id="star-life-span">约 100 亿年</b></div>
        <div class="readout__item"><span>最终结局</span><b id="star-end">白矮星</b></div>
      </div>
      <div class="control">
        <label class="control__label" for="star-step">演化阶段 <output id="star-step-out">1 / 5</output></label>
        <input id="star-step" type="range" min="0" max="4" step="1" value="0">
      </div>
      <div class="btn-row">
        <button class="btn btn--sm btn--cyan" type="button" id="star-play">${icon('play', { size: 15 })} 播放演化</button>
      </div>
      <div class="tool-note">图中给出的是典型路径。实际上，质量、金属丰度、是否拥有伴星等因素都会影响演化细节；大质量恒星的结局尤其复杂。</div>
    </div>
  </div>`;
}

function lightYear() {
  return `<div class="tool-layout tool-layout--wide">
    <div class="tool-stage" style="padding:24px;display:grid;align-content:center;min-height:420px">
      <span class="tool-stage__badge">1 光年 ≈ 9.46 万亿千米</span>
      <div class="convert-grid">
        <div class="control">
          <label class="control__label" for="ly-input">数值</label>
          <input id="ly-input" class="control-num" type="number" min="0" step="0.1" value="1">
        </div>
        <div class="control">
          <label class="control__label" for="ly-unit">单位</label>
          <select id="ly-unit" class="control-select">
            <option value="ly">光年（ly）</option>
            <option value="au">天文单位（AU）</option>
            <option value="km">千米（km）</option>
          </select>
        </div>
      </div>
      <div class="readout" style="margin-top:16px">
        <div class="readout__item"><span>千米</span><b id="ly-km">9.46 万亿 km</b></div>
        <div class="readout__item"><span>天文单位</span><b id="ly-au">63,241 AU</b></div>
        <div class="readout__item"><span>光年</span><b id="ly-ly">1 ly</b></div>
        <div class="readout__item"><span>光走完需要</span><b id="ly-time">1 年</b></div>
        <div class="readout__item readout__item--wide"><span>换算说明</span><b style="font-size:.72rem;color:var(--ink-3);font-weight:400;line-height:1.5">光年是距离，不是时间。我们看到的遥远星光，是它很久以前发出的。</b></div>
      </div>
      <div class="tool-note" style="margin-top:16px">1 天文单位 = 地球到太阳的平均距离 ≈ 1.496 亿千米。1 光年 ≈ 63,241 天文单位。</div>
    </div>
    <div class="tool-panel">
      <h2>常见距离</h2>
      <table class="distance-table">
        <thead><tr><th>目标</th><th>距离</th><th>光行时间</th></tr></thead>
        <tbody>
          <tr><td>月球</td><td><b>38.4 万 km</b></td><td>约 1.3 秒</td></tr>
          <tr><td>太阳</td><td><b>1.496 亿 km</b></td><td>约 8 分 20 秒</td></tr>
          <tr><td>海王星</td><td><b>约 45 亿 km</b></td><td>约 4.2 小时</td></tr>
          <tr><td>比邻星</td><td><b>4.24 光年</b></td><td>约 4.24 年</td></tr>
          <tr><td>银河系中心</td><td><b>约 2.6 万光年</b></td><td>约 2.6 万年</td></tr>
          <tr><td>仙女座星系</td><td><b>约 254 万光年</b></td><td>约 254 万年</td></tr>
          <tr><td>可观测宇宙边缘</td><td><b>约 465 亿光年</b></td><td>约 465 亿年</td></tr>
        </tbody>
      </table>
      <div class="tool-note">表中“光行时间”是按距离除以光速得到的传播时间。宇宙膨胀会让极远天体的实际距离与光行时间关系变得复杂。</div>
    </div>
  </div>`;
}

const STAGES = {
  'solar-system': solarSystem,
  'universe-scale': universeScale,
  'black-hole': blackHole,
  'rocket-lab': rocketLab,
  'moon-phases': moonPhases,
  'planet-weight': planetWeight,
  'star-life': starLife,
  'light-year': lightYear,
};

const EXPLAINERS = {
  'solar-system': [
    { icon: 'compass', title: '怎么玩', list: ['点击任意行星查看资料', '拖动速度滑块改变演示节奏', '按暂停键仔细观察轨道位置'] },
    { icon: 'orbit', title: '背后的科学', text: '行星沿近似圆形的轨道绕太阳公转，离太阳越远，公转一圈需要的时间越长。开普勒定律描述了这种关系。' },
    { icon: 'info', title: '为什么不是真实比例', text: '如果按真实比例，海王星轨道会远到屏幕之外，行星小得几乎看不见。示意图牺牲比例，换取可读性。' },
  ],
  'universe-scale': [
    { icon: 'scale', title: '怎么玩', list: ['点击层级按钮直接跳转', '用“放大/缩小一层”逐步比较', '注意每一层与上一层的倍数差异'] },
    { icon: 'ruler', title: '数量级思维', text: '科学家常把极大或极小的数字写成 10 的幂。从人体到可观测宇宙，跨越约 27 个数量级。' },
    { icon: 'info', title: '注意', text: '奥尔特云的范围是理论推断，边界并不精确；可观测宇宙也不是整个宇宙的全部。' },
  ],
  'black-hole': [
    { icon: 'blackhole', title: '怎么玩', list: ['调质量，看事件视界大小变化', '调角度，观察吸积盘形态', '调亮度，比较不同辐射强度'] },
    { icon: 'atom', title: '背后的科学', text: '事件视界半径与质量成正比。太阳质量的黑洞，事件视界直径只有约 6 千米；银河系中心的超大质量黑洞则大得多。' },
    { icon: 'info', title: '这不是精确模拟', text: '真实黑洞周围的辐射、磁场和等离子体极其复杂，需要广义相对论磁流体力学模拟。这里的图像只帮助建立直觉。' },
  ],
  'rocket-lab': [
    { icon: 'rocket', title: '怎么玩', list: ['先设质量与推力，再点火', '观察加速度如何随质量变化', '对比不同推力下的高度曲线'] },
    { icon: 'atom', title: '背后的科学', text: '牛顿第二定律：加速度 = 合力 ÷ 质量。推力必须大于重力，火箭才能离地；随着燃料消耗，质量变小，加速度会增大。' },
    { icon: 'info', title: '安全提醒', text: '这是电脑模拟。请勿在家尝试自制发动机、使用易燃推进剂或拆解高压设备。' },
  ],
  'moon-phases': [
    { icon: 'moon', title: '怎么玩', list: ['拖动月球或滑动角度', '观察右侧“从地球看”的月相', '点击下方八个阶段快速跳转'] },
    { icon: 'atom', title: '背后的科学', text: '月球本身不发光，只反射太阳光。日、地、月相对位置改变，我们看到被照亮部分的比例随之改变。' },
    { icon: 'info', title: '常见误区', text: '月相不是地球影子造成的。地球影子遮住月球时发生的是月食，而不是每月一次的月相变化。' },
  ],
  'planet-weight': [
    { icon: 'weight', title: '怎么玩', list: ['输入你在地球上的体重', '选择不同天体', '比较重量与质量的区别'] },
    { icon: 'atom', title: '背后的科学', text: '重量 = 质量 × 重力加速度。地球表面 g ≈ 9.8 m/s²，月球约 1.62 m/s²，因此同一物体在月球上更“轻”。' },
    { icon: 'info', title: '注意', text: '日常说的“体重 40 千克”其实是质量。物理上重量用牛顿表示。' },
  ],
  'star-life': [
    { icon: 'star', title: '怎么玩', list: ['拖动质量滑块选择恒星', '用阶段滑块逐步查看演化', '点击播放自动演示'] },
    { icon: 'atom', title: '背后的科学', text: '恒星靠核心核聚变抵抗引力坍缩。质量越大，核心温度越高，燃料消耗越快，寿命反而越短。' },
    { icon: 'info', title: '注意', text: '太阳不会变成黑洞。它会在约 50 亿年后成为红巨星，最后留下白矮星。' },
  ],
  'light-year': [
    { icon: 'light', title: '怎么玩', list: ['输入数值并选择单位', '查看三种单位的换算结果', '对照常见天体距离表'] },
    { icon: 'atom', title: '背后的科学', text: '光速约为每秒 299,792 千米。光年就是光在一年中走过的距离，约 9.46 万亿千米。' },
    { icon: 'info', title: '常见误区', text: '光年不是时间单位。说“看到 100 光年外的星”，意思是看到它 100 年前发出的光。' },
  ],
};

const RELATED_TOPIC = {
  'solar-system': 'solar-system',
  'universe-scale': 'universe',
  'black-hole': 'black-holes',
  'rocket-lab': 'space-life',
  'moon-phases': 'earth-moon',
  'planet-weight': 'earth-moon',
  'star-life': 'stars',
  'light-year': 'astronomy',
};

function relatedArticles(t) {
  const list = articlesByTopic(RELATED_TOPIC[t.slug] || 'astronomy').slice(0, 4);
  if (!list.length) return '';
  return `<section class="section section--tight">
    <div class="container">
      ${sectionHead({ eyebrow: 'Read · 配套阅读', title: '把这个工具和文章一起用', desc: '先读概念，再动手调节参数，理解会更牢固。' })}
      <div class="article-list">
        ${list
          .map(
            (a) => `<a class="article-list__item" href="${url(`articles/${a.slug}/`)}">
          <img src="${a.cover}" alt="" width="68" height="52" loading="lazy">
          <span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p></span>
        </a>`
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

export function toolPage(t) {
  const main = `${pageHead(t)}
  <div class="container tool-page">
    ${STAGES[t.slug]()}
    ${explainer(t, EXPLAINERS[t.slug])}
  </div>
  ${relatedArticles(t)}`;

  return layout({
    title: `${t.title} · 互动工具 · ${SITE.cn}`,
    description: `${t.desc} 适合小学 ${t.grade[0]}—${t.grade[1]} 年级，本地运行、无需注册。`,
    path: `tools/${t.slug}/`,
    section: 'tools',
    ogImage: `/assets/images/tools/${t.slug}.svg`,
    main,
    scripts: [`/src/tools/${t.slug}.js`],
  });
}

export function toolsIndexPage() {
  const main = `${breadcrumb([
    { label: '首页', href: url('') },
    { label: '互动工具' },
  ])}
  <section class="page-hero">
    <div class="page-hero__bg"><img src="/assets/images/topics/universe.svg" alt="" width="800" height="450"></div>
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        <span class="page-hero__index">8 个模拟器</span>
        <h1>动手玩，才真正理解</h1>
        <p class="page-hero__desc">调节参数、拖动天体、计算距离。每个工具都能真实操作，并明确告诉你它简化了什么。</p>
        <div class="page-hero__meta">
          <span class="badge badge--gold">${tools.length} 个工具</span>
          <span class="badge badge--soft">全部本地运行</span>
          <span class="badge badge--glass">无需注册</span>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="tool-grid">
        ${tools.map((t) => toolCard(t)).join('\n        ')}
      </div>
      <div class="data-note" style="margin-top:24px">
        ${icon('shield', { size: 14 })} 所有模拟器都是教学示意，用于帮助理解概念，不能替代专业天文计算或工程仿真。涉及太阳观测时，必须使用专业认证设备并由成人陪同。
      </div>
    </div>
  </section>`;

  return layout({
    title: `互动宇宙模拟器 · ${SITE.cn}`,
    description: '8 个可实际操作的宇宙模拟器：太阳系探索器、宇宙尺度、黑洞、火箭发射、月相、行星重量、恒星一生与光年计算器。',
    path: 'tools/',
    section: 'tools',
    main,
  });
}
