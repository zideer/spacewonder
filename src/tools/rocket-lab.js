/** 火箭发射实验室：简化教学模型 */

const canvas = document.getElementById('rocket-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;

  const G = 9.80665;
  const inputs = {
    mass: document.getElementById('rk-mass'),
    thrust: document.getElementById('rk-thrust'),
    burn: document.getElementById('rk-burn'),
    drag: document.getElementById('rk-drag'),
  };
  const outs = {
    mass: document.getElementById('rk-mass-out'),
    thrust: document.getElementById('rk-thrust-out'),
    burn: document.getElementById('rk-burn-out'),
    drag: document.getElementById('rk-drag-out'),
    acc: document.getElementById('rk-acc'),
    alt: document.getElementById('rk-alt'),
    vel: document.getElementById('rk-vel'),
  };
  const launchBtn = document.getElementById('rk-launch');
  const resetBtn = document.getElementById('rk-reset');

  let sim = null;
  let raf = 0;

  function values() {
    return {
      mass: Number(inputs.mass.value) * 1000, // kg
      thrust: Number(inputs.thrust.value) * 1000, // N
      burn: Number(inputs.burn.value), // s
      drag: Number(inputs.drag.value),
    };
  }

  function labelValues() {
    outs.mass.textContent = `${Number(inputs.mass.value).toLocaleString('zh-CN')} 吨`;
    outs.thrust.textContent = `${Number(inputs.thrust.value).toLocaleString('zh-CN')} 千牛`;
    outs.burn.textContent = `${inputs.burn.value} 秒`;
    outs.drag.textContent = Number(inputs.drag.value).toFixed(2);
  }

  function reset() {
    cancelAnimationFrame(raf);
    sim = { t: 0, alt: 0, vel: 0, acc: 0, maxAlt: 0, running: false, landed: false };
    outs.acc.textContent = '0.0 g';
    outs.alt.textContent = '0 km';
    outs.vel.textContent = '0 m/s';
    launchBtn.innerHTML = '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5.5v13l10-6.5z"/></svg> 点火发射';
    draw(0);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(sim ? sim.alt : 0);
  }

  function draw(alt) {
    ctx.clearRect(0, 0, w, h);
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#050A19');
    sky.addColorStop(0.55, '#0C1734');
    sky.addColorStop(1, '#16224A');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const starCount = Math.max(20, 70 - Math.floor(alt / 3000));
    for (let i = 0; i < starCount; i++) {
      const x = ((i * 97.13) % w + w) % w;
      const y = ((i * 53.7) % (h * 0.75) + h * 0.02) % (h * 0.75);
      ctx.globalAlpha = 0.25 + ((i * 7) % 60) / 100;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x, y, (i % 3) * 0.4 + 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 地面
    const groundY = h - 32;
    const kill = Math.min(alt / 40000, 1);
    ctx.fillStyle = `rgba(30, 44, 92, ${1 - kill * 0.8})`;
    ctx.fillRect(0, groundY, w, 32);
    ctx.strokeStyle = 'rgba(158, 184, 232, .3)';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    // 高度刻度
    ctx.strokeStyle = 'rgba(158, 184, 232, .14)';
    ctx.fillStyle = 'rgba(147, 163, 198, .6)';
    ctx.font = `11px "SF Mono", Consolas, monospace`;
    for (let i = 1; i <= 5; i++) {
      const y = groundY - i * (groundY - 50) * 0.16;
      ctx.beginPath();
      ctx.moveTo(w - 72, y);
      ctx.lineTo(w - 12, y);
      ctx.stroke();
      ctx.fillText(`${i * 20} km`, w - 68, y - 4);
    }

    // 火箭位置
    const rise = Math.min(alt / 12000, 1);
    const rx = w * 0.4;
    const ry = groundY - 40 - rise * (groundY - 120);

    // 尾焰
    if (sim?.running && sim.t <= values().burn) {
      const flame = 26 + Math.sin(performance.now() / 40) * 8;
      const grad = ctx.createLinearGradient(rx, ry + 34, rx, ry + 34 + flame);
      grad.addColorStop(0, 'rgba(255, 246, 218, .95)');
      grad.addColorStop(0.4, 'rgba(255, 213, 106, .8)');
      grad.addColorStop(1, 'rgba(255, 156, 101, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(rx - 9, ry + 30);
      ctx.quadraticCurveTo(rx, ry + 34 + flame, rx + 9, ry + 30);
      ctx.closePath();
      ctx.fill();
    }

    // 火箭
    ctx.save();
    ctx.translate(rx, ry);
    ctx.fillStyle = '#F8FAFF';
    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.quadraticCurveTo(16, -22, 16, 22);
    ctx.lineTo(-16, 22);
    ctx.quadraticCurveTo(-16, -22, 0, -52);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#263C73';
    ctx.beginPath();
    ctx.arc(0, -14, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#55C6D5';
    ctx.beginPath();
    ctx.arc(0, -14, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF9C65';
    ctx.beginPath();
    ctx.moveTo(-16, 8);
    ctx.lineTo(-30, 30);
    ctx.lineTo(-13, 22);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(16, 8);
    ctx.lineTo(30, 30);
    ctx.lineTo(13, 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 轨迹线
    ctx.strokeStyle = 'rgba(85, 198, 213, .35)';
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(rx, groundY);
    ctx.lineTo(rx, ry + 30);
    ctx.stroke();
    ctx.setLineDash([]);

    if (sim?.landed) {
      ctx.fillStyle = 'rgba(255, 213, 106, .9)';
      ctx.font = `600 13px "PingFang SC", "Microsoft YaHei", sans-serif`;
      ctx.fillText(`最高高度约 ${(sim.maxAlt / 1000).toFixed(1)} 千米`, 22, 30);
    }
  }

  function step() {
    const v = values();
    const rate = 3; // 3 倍速，缩短课堂等待
    let steps = 8;
    for (let i = 0; i < steps; i++) {
      const dt = (1 / 60) * rate / steps;
      const alt = sim.alt;
      const rho = 1.225 * Math.exp(-Math.max(alt, 0) / 8500);
      const thrusting = sim.t < v.burn;
      const thrust = thrusting ? v.thrust : 0;
      const dragForce = 0.5 * rho * sim.vel * Math.abs(sim.vel) * v.drag * 24;
      const gravity = G * (1 - alt / 6.4e7) ** 2;
      const acc = (thrust - dragForce - v.mass * gravity) / v.mass;
      sim.vel += acc * dt;
      sim.alt += sim.vel * dt;
      sim.t += dt;
      sim.acc = acc;
      sim.maxAlt = Math.max(sim.maxAlt, sim.alt);
      if (sim.alt <= 0 && sim.t > 1) {
        sim.alt = 0;
        sim.vel = 0;
        sim.landed = true;
        sim.running = false;
        break;
      }
    }

    outs.acc.textContent = `${(sim.acc / G).toFixed(1)} g`;
    outs.alt.textContent = `${(sim.alt / 1000).toFixed(1)} km`;
    outs.vel.textContent = `${Math.round(sim.vel)} m/s`;
    draw(sim.alt);

    if (sim.running) {
      raf = requestAnimationFrame(step);
    } else {
      launchBtn.innerHTML = '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5.5v13l10-6.5z"/></svg> 再发射一次';
    }
  }

  launchBtn?.addEventListener('click', () => {
    cancelAnimationFrame(raf);
    sim = { t: 0, alt: 0, vel: 0, acc: 0, maxAlt: 0, running: true, landed: false };
    outs.acc.textContent = '0.0 g';
    step();
  });
  resetBtn?.addEventListener('click', reset);
  Object.values(inputs).forEach((el) => el?.addEventListener('input', labelValues));

  new ResizeObserver(() => resize()).observe(canvas);
  labelValues();
  reset();
}
