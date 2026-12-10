/** 太阳系互动探索器 */
import { planets } from '../data/planets.js';

const BASE = (document.querySelector('meta[name="sw-base"]')?.content || '/').replace(/\/?$/, '/');
const svg = document.getElementById('solar-canvas');
if (svg) {
  const NS = 'http://www.w3.org/2000/svg';
  const CX = 500;
  const CY = 280;
  const RING = {
    mercury: [78, 6],
    venus: [112, 8],
    earth: [148, 8],
    mars: [184, 6],
    jupiter: [246, 18],
    saturn: [300, 15],
    uranus: [350, 10],
    neptune: [398, 10],
  };
  const speeds = { mercury: 4.15, venus: 1.62, earth: 1.0, mars: 0.53, jupiter: 0.084, saturn: 0.034, uranus: 0.012, neptune: 0.006 };
  const info = document.getElementById('solar-info');
  const picker = document.getElementById('solar-picker');
  const speedInput = document.getElementById('solar-speed');
  const speedOut = document.getElementById('solar-speed-out');
  const toggle = document.getElementById('solar-toggle');
  const reset = document.getElementById('solar-reset');

  let selected = 'earth';
  let paused = false;
  let speed = 1;
  let angles = {};
  planets.forEach((p) => (angles[p.slug] = Math.random() * Math.PI * 2));

  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `
    <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF6DA" stop-opacity=".95"/>
      <stop offset="45%" stop-color="#FFD56A" stop-opacity=".55"/>
      <stop offset="100%" stop-color="#FF9C65" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sun-core" cx="38%" cy="36%" r="72%">
      <stop offset="0%" stop-color="#FFF9E6"/>
      <stop offset="55%" stop-color="#FFD56A"/>
      <stop offset="100%" stop-color="#E08A2B"/>
    </radialGradient>`;
  svg.appendChild(defs);

  const bg = document.createElementNS(NS, 'g');
  for (let i = 0; i < 70; i++) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', String(Math.random() * 1000));
    c.setAttribute('cy', String(Math.random() * 560));
    c.setAttribute('r', String(Math.random() * 1.2 + 0.3));
    c.setAttribute('fill', '#fff');
    c.setAttribute('opacity', String(Math.random() * 0.5 + 0.15));
    bg.appendChild(c);
  }
  svg.appendChild(bg);

  const orbitLayer = document.createElementNS(NS, 'g');
  const planetLayer = document.createElementNS(NS, 'g');
  svg.appendChild(orbitLayer);
  svg.appendChild(planetLayer);

  const glow = document.createElementNS(NS, 'circle');
  glow.setAttribute('cx', CX);
  glow.setAttribute('cy', CY);
  glow.setAttribute('r', 92);
  glow.setAttribute('fill', 'url(#sun-glow)');
  planetLayer.appendChild(glow);
  const sun = document.createElementNS(NS, 'circle');
  sun.setAttribute('cx', CX);
  sun.setAttribute('cy', CY);
  sun.setAttribute('r', 34);
  sun.setAttribute('fill', 'url(#sun-core)');
  planetLayer.appendChild(sun);
  const sunLabel = document.createElementNS(NS, 'text');
  sunLabel.setAttribute('x', CX);
  sunLabel.setAttribute('y', CY + 56);
  sunLabel.setAttribute('text-anchor', 'middle');
  sunLabel.setAttribute('fill', '#FFD56A');
  sunLabel.setAttribute('font-size', '11');
  sunLabel.textContent = '太阳';
  planetLayer.appendChild(sunLabel);

  const nodes = {};
  planets.forEach((p) => {
    const [rx, size] = RING[p.slug];
    const ry = rx * 0.56;
    const ring = document.createElementNS(NS, 'ellipse');
    ring.setAttribute('cx', CX);
    ring.setAttribute('cy', CY);
    ring.setAttribute('rx', String(rx));
    ring.setAttribute('ry', String(ry));
    ring.setAttribute('class', 'orbit-ring');
    orbitLayer.appendChild(ring);

    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'planet-node');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${p.name}：${p.tagline}`);
    g.dataset.slug = p.slug;

    const halo = document.createElementNS(NS, 'circle');
    halo.setAttribute('r', String(size + 6));
    halo.setAttribute('fill', p.color);
    halo.setAttribute('opacity', '0.12');
    g.appendChild(halo);

    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', String(size));
    c.setAttribute('fill', p.color);
    c.setAttribute('stroke', '#fff');
    c.setAttribute('stroke-width', '1');
    c.setAttribute('stroke-opacity', '.45');
    g.appendChild(c);

    if (p.slug === 'saturn') {
      const e = document.createElementNS(NS, 'ellipse');
      e.setAttribute('rx', String(size * 1.9));
      e.setAttribute('ry', String(size * 0.55));
      e.setAttribute('fill', 'none');
      e.setAttribute('stroke', '#F3DFB6');
      e.setAttribute('stroke-width', '3');
      e.setAttribute('opacity', '.8');
      e.setAttribute('transform', 'rotate(-18)');
      g.appendChild(e);
    }

    const label = document.createElementNS(NS, 'text');
    label.setAttribute('class', 'planet-label');
    label.setAttribute('y', String(-size - 8));
    label.textContent = p.name;
    g.appendChild(label);

    g.addEventListener('click', () => select(p.slug));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select(p.slug);
      }
    });
    planetLayer.appendChild(g);
    nodes[p.slug] = { g, rx, ry };
  });

  function select(slug) {
    selected = slug;
    Object.entries(nodes).forEach(([key, node]) => {
      node.g.classList.toggle('is-active', key === slug);
    });
    picker.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.slug === slug)));
    const p = planets.find((x) => x.slug === slug);
    const stat = (i) => p.stats[i]?.value || '—';
    info.innerHTML = `<div class="solar-info__head">
        <img src="${BASE}assets/images/planets/${p.slug}.svg" alt="" width="46" height="46">
        <div><h3>${p.name}</h3><span>${p.en.toUpperCase()} · ${p.type}</span></div>
      </div>
      <p class="solar-info__desc">${p.tagline}</p>
      <div class="solar-info__facts">
        <div><span>直径</span><b>${stat(0)}</b></div>
        <div><span>与太阳平均距离</span><b>${stat(1)}</b></div>
        <div><span>公转周期</span><b>${stat(2)}</b></div>
        <div><span>自转周期</span><b>${stat(3)}</b></div>
        <div><span>已知卫星</span><b>${stat(5)}</b></div>
      </div>
      <a class="btn btn--sm btn--ghost btn--block" href="${BASE}planets/${p.slug}/">查看完整天体页面 →</a>`;
  }

  planets.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.slug = p.slug;
    b.textContent = p.name;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => select(p.slug));
    picker.appendChild(b);
  });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!paused) {
      planets.forEach((p) => {
        angles[p.slug] += dt * speeds[p.slug] * speed * 0.55;
        const a = angles[p.slug];
        const { rx, ry } = nodes[p.slug];
        nodes[p.slug].g.setAttribute('transform', `translate(${(CX + Math.cos(a) * rx).toFixed(2)} ${(CY + Math.sin(a) * ry).toFixed(2)})`);
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  speedInput?.addEventListener('input', (e) => {
    speed = Number(e.target.value);
    speedOut.textContent = `${speed.toFixed(1)}×`;
  });

  toggle?.addEventListener('click', () => {
    paused = !paused;
    toggle.innerHTML = paused
      ? '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5.5v13l10-6.5z"/></svg> 继续动画'
      : '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5v13M15 5.5v13"/></svg> 暂停动画';
  });

  reset?.addEventListener('click', () => {
    planets.forEach((p, i) => (angles[p.slug] = (i / planets.length) * Math.PI * 2));
    speedInput.value = '1';
    speed = 1;
    speedOut.textContent = '1.0×';
    select('earth');
  });

  select('earth');
}
