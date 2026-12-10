/** 行星重量计算器：正确区分质量与重量 */

const input = document.getElementById('w-input');
const result = document.getElementById('w-result');
const note = document.getElementById('w-note');
const massLabel = document.getElementById('w-mass');
const bodyName = document.getElementById('w-body-name');
const picker = document.getElementById('body-picker');
const bars = document.getElementById('weight-bars');

const G_EARTH = 9.80665;
const bodies = [
  { slug: 'earth', name: '地球', g: 9.807 },
  { slug: 'moon', name: '月球', g: 1.62 },
  { slug: 'mercury', name: '水星', g: 3.7 },
  { slug: 'venus', name: '金星', g: 8.87 },
  { slug: 'mars', name: '火星', g: 3.71 },
  { slug: 'jupiter', name: '木星', g: 24.79 },
  { slug: 'saturn', name: '土星', g: 10.44 },
  { slug: 'uranus', name: '天王星', g: 8.69 },
  { slug: 'neptune', name: '海王星', g: 11.15 },
  { slug: 'pluto', name: '冥王星', g: 0.62 },
];

let selected = 'moon';

function fmt(n) {
  if (n >= 100) return n.toFixed(0);
  if (n >= 10) return n.toFixed(1);
  return n.toFixed(2);
}

function render() {
  const mass = Math.min(Math.max(Number(input.value) || 0, 1), 200);
  const body = bodies.find((b) => b.slug === selected) || bodies[1];
  const kgf = (mass * body.g) / G_EARTH;
  const newton = mass * body.g;

  massLabel.textContent = `${fmt(mass)} 千克`;
  bodyName.textContent = body.name;
  result.textContent = `${fmt(kgf)} 千克力`;
  note.textContent = `质量 ${fmt(mass)} kg 不变；在${body.name}上重力加速度约 ${body.g} m/s²，重量约 ${fmt(newton)} 牛顿。`;

  picker.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.body === selected)));

  bars.innerHTML = bodies
    .map((b) => {
      const w = (mass * b.g) / G_EARTH;
      const pct = Math.min(100, (w / (mass * 2.53)) * 100);
      return `<div class="weight-bar"><span>${b.name}</span><span class="weight-bar__track"><i style="width:${pct}%"></i></span><b>${fmt(w)} kgf</b></div>`;
    })
    .join('');
}

picker?.querySelectorAll('button').forEach((b) => {
  b.addEventListener('click', () => {
    selected = b.dataset.body;
    render();
  });
});
input?.addEventListener('input', render);
render();
