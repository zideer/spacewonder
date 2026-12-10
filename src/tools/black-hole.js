/** 黑洞探索模拟器：概念性可视化（非广义相对论数值模拟） */

const canvas = document.getElementById('bh-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mass = 10;
  let angle = 18;
  let glow = 1;

  const stars = Array.from({ length: 150 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.3 + 0.3,
    a: Math.random() * 0.6 + 0.15,
  }));

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const massInput = document.getElementById('bh-mass');
  const angleInput = document.getElementById('bh-angle');
  const glowInput = document.getElementById('bh-glow');
  const massOut = document.getElementById('bh-mass-out');
  const angleOut = document.getElementById('bh-angle-out');
  const glowOut = document.getElementById('bh-glow-out');
  const rOut = document.getElementById('bh-r');
  const mOut = document.getElementById('bh-m');

  function readouts() {
    massOut.textContent = `${mass} 倍太阳质量`;
    angleOut.textContent = `${angle}°`;
    glowOut.textContent = `${Math.round(glow * 100)}%`;
    const rs = 2.95 * mass;
    rOut.textContent = `约 ${(rs * 2).toFixed(rs * 2 < 100 ? 1 : 0)} km`;
    mOut.textContent = `${mass} M☉`;
  }

  massInput?.addEventListener('input', (e) => {
    mass = Number(e.target.value);
    readouts();
  });
  angleInput?.addEventListener('input', (e) => {
    angle = Number(e.target.value);
    readouts();
  });
  glowInput?.addEventListener('input', (e) => {
    glow = Number(e.target.value) / 100;
    readouts();
  });

  let t0 = performance.now();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function draw(now = 0) {
    const time = still ? 0 : (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.7);
    bg.addColorStop(0, '#1A2450');
    bg.addColorStop(0.55, '#0E1836');
    bg.addColorStop(1, '#050A19');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    stars.forEach((s) => {
      ctx.globalAlpha = s.a;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    const cx = w * 0.5;
    const cy = h * 0.5;
    const base = Math.min(w, h);
    const R = Math.min(base * 0.16, base * 0.12 + Math.log10(mass) * base * 0.035);
    const ry = Math.max(6, R * 0.24 * (1 + Math.sin((angle * Math.PI) / 180) * 1.6));
    const diskOuter = R * 2.9;

    // 外层光晕
    const halo = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 2.6);
    halo.addColorStop(0, `rgba(255, 213, 106, ${0.18 * glow})`);
    halo.addColorStop(0.5, `rgba(255, 156, 101, ${0.1 * glow})`);
    halo.addColorStop(1, 'rgba(118, 102, 197, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 2.6, 0, Math.PI * 2);
    ctx.fill();

    // 吸积盘（后半部分）
    const wobble = Math.sin(time * 0.35) * 0.04;
    const rot = -0.28 + wobble;
    const drawDisk = (start, end, alpha, width) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, diskOuter, ry, 0, start, end);
      ctx.strokeStyle = `rgba(255, 156, 101, ${alpha * glow})`;
      ctx.lineWidth = width;
      ctx.shadowColor = 'rgba(255, 156, 101, .55)';
      ctx.shadowBlur = 18 * glow;
      ctx.stroke();
      ctx.restore();
    };

    drawDisk(Math.PI, Math.PI * 2, 0.75, R * 0.42);
    drawDisk(Math.PI * 0.85, Math.PI * 1.15, 0.95, R * 0.1);
    drawDisk(0, Math.PI, 0.55, R * 0.3);

    // 引力透镜：被弯折的背景光弧
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = `rgba(255, 213, 106, ${0.5 * glow})`;
    ctx.lineWidth = Math.max(1.2, R * 0.035);
    ctx.beginPath();
    ctx.arc(0, -R * 1.55, R * 1.45, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
    ctx.strokeStyle = `rgba(118, 102, 197, ${0.45 * glow})`;
    ctx.beginPath();
    ctx.arc(0, R * 1.35, R * 1.7, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.restore();

    // 吸积盘前半部分
    drawDisk(0, Math.PI, 0.9, R * 0.36);

    // 黑洞本体（事件视界）
    const core = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.05, cx, cy, R);
    core.addColorStop(0, '#0A0F1E');
    core.addColorStop(0.75, '#03050C');
    core.addColorStop(1, '#000');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();

    // 光子环
    ctx.strokeStyle = `rgba(255, 213, 106, ${0.9 * Math.min(glow, 1.2)})`;
    ctx.lineWidth = Math.max(1.4, R * 0.04);
    ctx.shadowColor = '#FFD56A';
    ctx.shadowBlur = 22 * glow;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.03, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // 标注
    const compact = w < 560;
    ctx.font = `500 ${Math.max(11, base * 0.022)}px "PingFang SC", "Microsoft YaHei", sans-serif`;
    ctx.fillStyle = 'rgba(234, 241, 255, .8)';
    ctx.strokeStyle = 'rgba(234, 241, 255, .35)';
    ctx.lineWidth = 1;

    const labelR = R * 1.03;
    ctx.beginPath();
    ctx.moveTo(cx + labelR * 0.72, cy + labelR * 0.72);
    ctx.lineTo(cx + R * 1.45, cy + R * 1.45);
    ctx.stroke();
    ctx.fillText('事件视界', cx + R * 1.52, cy + R * 1.5);

    ctx.beginPath();
    if (compact) {
      const diskLabelX = Math.max(10, cx - diskOuter * 0.95);
      ctx.moveTo(cx - diskOuter * 0.66, cy + ry * 0.66);
      ctx.lineTo(diskLabelX + 34, cy + ry + 30);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 190, 140, .9)';
      ctx.fillText('吸积盘', diskLabelX, cy + ry + 40);
    } else {
      ctx.moveTo(cx + diskOuter * 0.7, cy + ry * 0.7);
      ctx.lineTo(cx + diskOuter * 0.82, cy + ry + 34);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 190, 140, .9)';
      ctx.fillText('吸积盘（气体摩擦发热）', cx + diskOuter * 0.5, cy + ry + 48);
    }

    if (angle > 34) {
      ctx.fillStyle = 'rgba(195, 184, 255, .85)';
      ctx.fillText('弯曲的星光', cx - diskOuter * 0.85, cy - R * 1.3);
    }

    requestAnimationFrame(draw);
  }

  new ResizeObserver(() => {
    resize();
  }).observe(canvas);

  resize();
  readouts();
  requestAnimationFrame(draw);
}
