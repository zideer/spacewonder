/** 月相模拟器：拖动月球，观察从地球看到的月相 */

const svg = document.getElementById('moon-canvas');
if (svg) {
  const NS = 'http://www.w3.org/2000/svg';
  const EX = 350;
  const EY = 260;
  const ORBIT = 172;
  const angleInput = document.getElementById('moon-angle');
  const angleOut = document.getElementById('moon-angle-out');
  const nameEl = document.getElementById('moon-phase-name');
  const descEl = document.getElementById('moon-phase-desc');
  const timeline = document.getElementById('moon-timeline');

  const phases = [
    { name: '新月', desc: '月球位于地球和太阳之间，被照亮的一面背对地球，我们几乎看不到它。' },
    { name: '娥眉月', desc: '月球稍微移开，我们看到右侧一条细细的亮边。亮面朝西，黄昏后出现在西方天空。' },
    { name: '上弦月', desc: '月球、地球、太阳构成直角，我们看到右半边亮，通常在傍晚出现在南方天空。' },
    { name: '盈凸月', desc: '亮面继续增大，已经超过一半，但还没有完全变圆。' },
    { name: '满月', desc: '地球位于太阳和月球之间，整个被照亮的半球朝向地球，我们看到完整的圆月。' },
    { name: '亏凸月', desc: '满月之后，左侧开始变暗，亮面逐渐减小。' },
    { name: '下弦月', desc: '我们看到左半边亮，通常在深夜升起，清晨出现在南方天空。' },
    { name: '残月', desc: '亮面只剩左侧一条细边，黎明前出现在东方天空。' },
  ];

  let angle = 0;

  function create(tag, attrs = {}) {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  // 背景
  svg.appendChild(create('rect', { width: 900, height: 520, fill: 'url(#moon-bg)' }));
  const defs = create('defs');
  defs.innerHTML = `<radialGradient id="moon-bg" cx="40%" cy="40%" r="80%"><stop offset="0%" stop-color="#15224A"/><stop offset="100%" stop-color="#070D20"/></radialGradient>
    <radialGradient id="moon-earth" cx="36%" cy="32%" r="72%"><stop offset="0%" stop-color="#9FE6FF"/><stop offset="55%" stop-color="#3E8EDE"/><stop offset="100%" stop-color="#123367"/></radialGradient>
    <radialGradient id="moon-sun" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFF6DA"/><stop offset="55%" stop-color="#FFD56A"/><stop offset="100%" stop-color="#E08A2B"/></radialGradient>
    <filter id="moon-glow"><feGaussianBlur stdDeviation="12"/></filter>`;
  svg.appendChild(defs);

  for (let i = 0; i < 50; i++) {
    svg.appendChild(create('circle', { cx: Math.random() * 900, cy: Math.random() * 520, r: Math.random() * 1.1 + 0.3, fill: '#fff', opacity: Math.random() * 0.4 + 0.1 }));
  }

  // 太阳
  svg.appendChild(create('circle', { cx: 40, cy: EY, r: 62, fill: '#FFD56A', opacity: '0.18', filter: 'url(#moon-glow)' }));
  svg.appendChild(create('circle', { cx: 40, cy: EY, r: 34, fill: 'url(#moon-sun)' }));
  const sunText = create('text', { x: 40, y: EY + 58, fill: '#FFD56A', 'font-size': '13', 'text-anchor': 'middle' });
  sunText.textContent = '太阳';
  svg.appendChild(sunText);

  // 光线
  const rays = create('g', { stroke: '#FFD56A', 'stroke-width': '1.2', opacity: '.28' });
  [0, 26, -26, 52, -52].forEach((dy) => rays.appendChild(create('line', { x1: 80, y1: EY + dy, x2: 260, y2: EY + dy })));
  svg.appendChild(rays);

  // 轨道
  svg.appendChild(create('circle', { cx: EX, cy: EY, r: ORBIT, fill: 'none', stroke: 'rgba(158,184,232,.28)', 'stroke-dasharray': '4 8' }));

  // 地球
  svg.appendChild(create('circle', { cx: EX, cy: EY, r: 40, fill: 'url(#moon-earth)' }));
  svg.appendChild(create('path', { d: `M${EX - 20} ${EY - 16}c10-8 20 4 14 14-6 10-20 4-14-14z`, fill: '#3E9B72', opacity: '.75' }));
  const earthText = create('text', { x: EX, y: EY + 62, fill: '#9FB4D8', 'font-size': '12', 'text-anchor': 'middle' });
  earthText.textContent = '地球';
  svg.appendChild(earthText);

  // 月球
  const moonGroup = create('g');
  const moonHalo = create('circle', { r: 30, fill: '#C7D3EC', opacity: '.12' });
  const moonBody = create('circle', { r: 14, fill: '#2A3554' });
  const moonLit = create('path', { fill: '#E9EEFB' });
  const moonLabel = create('text', { x: 0, y: 34, fill: '#C7D3EC', 'font-size': '12', 'text-anchor': 'middle' });
  moonLabel.textContent = '月球';
  moonGroup.append(moonHalo, moonBody, moonLit, moonLabel);
  svg.appendChild(moonGroup);

  // 视线
  const sight = create('line', { stroke: 'rgba(85,198,213,.35)', 'stroke-width': '1', 'stroke-dasharray': '3 6' });
  svg.appendChild(sight);

  // 右侧：从地球看
  const panel = create('g');
  panel.appendChild(create('rect', { x: 640, y: 70, width: 210, height: 300, rx: 22, fill: 'rgba(255,255,255,.03)', stroke: 'rgba(158,184,232,.2)' }));
  const viewTitle = create('text', { x: 745, y: 100, fill: '#93A3C6', 'font-size': '11', 'letter-spacing': '2', 'text-anchor': 'middle' });
  viewTitle.textContent = '从地球看';
  panel.appendChild(viewTitle);

  const discDark = create('circle', { cx: 745, cy: 220, r: 62, fill: '#1B2547', stroke: 'rgba(158,184,232,.16)' });
  const discLit = create('path', { cx: 745, cy: 220, fill: '#E9EEFB' });
  const discShade = create('path', { fill: '#1B2547' });
  const phaseCaption = create('text', { x: 745, y: 316, fill: '#FFD56A', 'font-size': '14', 'text-anchor': 'middle' });
  panel.append(discDark, discLit, discShade, phaseCaption);
  svg.appendChild(panel);

  function halfDiscPath(cx, cy, r, right = true) {
    if (right) return `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} Z`;
    return `M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} Z`;
  }

  /**
   * 用“亮半面 + 半椭圆”拼出月相：
   * 亮面比例 < 0.5 时用暗色半椭圆“切掉”一部分，> 0.5 时用亮色半椭圆“补上”。
   */
  function paintPhase(litEl, shadeEl, cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    const frac = (1 - Math.cos(rad)) / 2;
    const mirrored = deg > 180;
    const transform = `translate(${cx} 0) scale(${mirrored ? -1 : 1} 1) translate(${-cx} 0)`;

    if (frac < 0.015) {
      litEl.setAttribute('d', '');
      shadeEl.setAttribute('d', '');
      return;
    }
    if (frac > 0.985) {
      litEl.setAttribute('d', `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`);
      litEl.setAttribute('transform', transform);
      shadeEl.setAttribute('d', '');
      return;
    }

    const cosAbs = Math.abs(Math.cos(rad)) * r;
    litEl.setAttribute('d', halfDiscPath(cx, cy, r, true));
    litEl.setAttribute('transform', transform);
    // 半椭圆：新月时用暗色切出细边，凸月时用亮色补齐
    shadeEl.setAttribute('d', `M${cx} ${cy - r} A${cosAbs} ${r} 0 0 ${frac > 0.5 ? 0 : 1} ${cx} ${cy + r} Z`);
    shadeEl.setAttribute('fill', frac > 0.5 ? '#E9EEFB' : '#1B2547');
    shadeEl.setAttribute('transform', transform);
  }

  function update() {
    const rad = (angle * Math.PI) / 180;
    const mx = EX - Math.cos(rad) * ORBIT;
    const my = EY - Math.sin(rad) * ORBIT;
    moonGroup.setAttribute('transform', `translate(${mx} ${my})`);
    sight.setAttribute('x1', EX);
    sight.setAttribute('y1', EY);
    sight.setAttribute('x2', mx);
    sight.setAttribute('y2', my);

    // 轨道上的月球：被太阳照亮的一半朝向太阳
    const sunDir = Math.atan2(EY - my, 40 - mx);
    moonLit.setAttribute('transform', `translate(${mx} ${my}) rotate(${(sunDir * 180) / Math.PI})`);
    moonLit.setAttribute('d', halfDiscPath(0, 0, 14, true));

    angleInput.value = String(Math.round(angle));
    angleOut.textContent = `${Math.round(angle)}°`;

    // 从地球看
    paintPhase(discLit, discShade, 745, 220, 62, angle);

    const idx = Math.floor(((angle + 22.5) % 360) / 45);
    const p = phases[idx] || phases[0];
    nameEl.textContent = p.name;
    descEl.textContent = p.desc;
    phaseCaption.textContent = p.name;
    timeline.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.phase) === idx)));
  }

  function setAngle(deg) {
    angle = ((deg % 360) + 360) % 360;
    update();
  }

  angleInput?.addEventListener('input', (e) => setAngle(Number(e.target.value)));

  timeline?.querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => setAngle(Number(b.dataset.phase) * 45));
  });

  // 拖动月球
  let dragging = false;
  const point = (evt) => {
    const pt = svg.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };
  const onMove = (evt) => {
    if (!dragging) return;
    const p = point(evt);
    const deg = (Math.atan2(EY - p.y, EX - p.x) * 180) / Math.PI;
    setAngle(deg);
  };

  svg.addEventListener('pointerdown', (evt) => {
    const p = point(evt);
    if (Math.hypot(p.x - (EX - Math.cos((angle * Math.PI) / 180) * ORBIT), p.y - (EY - Math.sin((angle * Math.PI) / 180) * ORBIT)) < 40) {
      dragging = true;
      svg.setPointerCapture(evt.pointerId);
    }
  });
  svg.addEventListener('pointermove', onMove);
  svg.addEventListener('pointerup', () => (dragging = false));
  svg.addEventListener('pointercancel', () => (dragging = false));

  setAngle(0);
}
