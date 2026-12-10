/** 恒星生命周期模拟器 */

const massInput = document.getElementById('star-mass');
const massOut = document.getElementById('star-mass-out');
const stepInput = document.getElementById('star-step');
const stepOut = document.getElementById('star-step-out');
const track = document.getElementById('star-track');
const detail = document.getElementById('star-detail');
const outcome = document.getElementById('star-outcome');
const lifeOut = document.getElementById('star-life-span');
const endOut = document.getElementById('star-end');
const playBtn = document.getElementById('star-play');

const STAGE_INFO = {
  星云: { color: '#7666C5', desc: '一团寒冷、稀薄的星际气体和尘埃。引力开始把物质聚集，密度逐渐升高。' },
  原恒星: { color: '#FF9C65', desc: '核心在收缩中升温，还没有点燃稳定的核聚变。周围常伴随吸积盘和喷流。' },
  红矮星: { color: '#D2603A', desc: '质量不到太阳一半的恒星，表面温度较低，燃烧非常缓慢，可以稳定发光上万亿年。' },
  主序星: { color: '#FFD56A', desc: '核心的氢核聚变稳定进行，向外的辐射压与引力达到平衡。太阳现在就在这个阶段。' },
  蓝巨星: { color: '#8FD9FF', desc: '质量大、温度高的年轻恒星，亮度极高，但燃料消耗很快，寿命只有几百万到几千万年。' },
  红巨星: { color: '#FF7A5C', desc: '核心氢耗尽后外层膨胀、变冷变红。太阳在约 50 亿年后会经历这个阶段。' },
  红超巨星: { color: '#FF5A3C', desc: '大质量恒星膨胀成巨大的红色超巨星，内部逐层进行更重的元素聚变。' },
  行星状星云: { color: '#55C6D5', desc: '外层气体被抛射出去，形成美丽的发光壳层，中心留下炽热的白矮星前身。' },
  白矮星: { color: '#C7D3EC', desc: '一颗地球大小、质量却接近太阳的致密残骸，靠余热发光，会慢慢冷却变暗。' },
  超新星: { color: '#FFF6DA', desc: '核心坍缩或失控聚变引发剧烈爆发，短时间内亮度可超过整个星系。' },
  中子星: { color: '#9FB4D8', desc: '直径只有几十千米，却拥有超过太阳的质量，一茶匙物质可达数亿吨。' },
  黑洞: { color: '#05070F', desc: '质量集中到连光也无法逃出的程度，留下事件视界。' },
};

function pathFor(mass) {
  if (mass < 0.5) return ['星云', '原恒星', '红矮星', '白矮星'];
  if (mass < 8) return ['星云', '原恒星', '主序星', '红巨星', '行星状星云', '白矮星'];
  if (mass < 20) return ['星云', '原恒星', '蓝巨星', '红超巨星', '超新星', '中子星'];
  return ['星云', '原恒星', '蓝巨星', '红超巨星', '超新星', '黑洞'];
}

function lifetime(mass) {
  const gyr = 10 * Math.pow(mass, -2.5);
  if (gyr >= 1000) return `${(gyr / 1000).toFixed(1)} 万亿年`;
  if (gyr >= 1) return `约 ${gyr.toFixed(gyr > 10 ? 0 : 1)} 亿年`;
  if (gyr >= 0.1) return `约 ${(gyr * 1000).toFixed(0)} 万年`;
  return `约 ${(gyr * 1e6).toFixed(0)} 万年`;
}

let mass = 1;
let step = 0;
let timer = 0;

function renderTrack(path) {
  track.innerHTML = path
    .map(
      (name, i) => `<button class="star-step${i === step ? ' is-active' : ''}" type="button" data-step="${i}" style="--sc:${STAGE_INFO[name].color}" aria-pressed="${i === step}">
      <span class="star-step__dot"></span><b>${name}</b><span>${i + 1}</span>
    </button>${i < path.length - 1 ? '<span class="star-arrow" aria-hidden="true">→</span>' : ''}`
    )
    .join('');

  track.querySelectorAll('[data-step]').forEach((b) => {
    b.addEventListener('click', () => {
      step = Number(b.dataset.step);
      render();
    });
  });
}

function render() {
  const path = pathFor(mass);
  step = Math.min(step, path.length - 1);
  const name = path[step];
  const info = STAGE_INFO[name];

  massOut.textContent = `${mass.toFixed(1)} M☉`;
  lifeOut.textContent = lifetime(mass);
  endOut.textContent = path[path.length - 1];
  stepOut.textContent = `${step + 1} / ${path.length}`;
  stepInput.max = String(path.length - 1);
  stepInput.value = String(step);

  renderTrack(path);

  detail.innerHTML = `<h3>${name}</h3><p>${info.desc}</p>`;
  outcome.innerHTML = `<span>初始质量：${mass.toFixed(1)} 太阳质量</span><span>路径长度：${path.length} 个阶段</span><span>最终结局：${path[path.length - 1]}</span>`;
}

massInput?.addEventListener('input', (e) => {
  mass = Number(e.target.value);
  step = 0;
  render();
});

stepInput?.addEventListener('input', (e) => {
  step = Number(e.target.value);
  render();
});

playBtn?.addEventListener('click', () => {
  clearInterval(timer);
  step = 0;
  render();
  timer = setInterval(() => {
    if (step >= pathFor(mass).length - 1) {
      clearInterval(timer);
      return;
    }
    step += 1;
    render();
  }, 1600);
});

render();
