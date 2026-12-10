/** 搜索页：读取 URL 关键词，查询构建期生成的搜索索引 */
const BASE = (document.querySelector('meta[name="sw-base"]')?.content || '/').replace(/\/?$/, '/');
const input = document.getElementById('search-page-input');
const list = document.getElementById('search-page-results');
const empty = document.getElementById('search-page-empty');
const form = document.getElementById('search-page-form');

let indexPromise = null;
const loadIndex = () => {
  if (!indexPromise) {
    indexPromise = fetch(`${BASE}search-index.json`, { cache: 'force-cache' })
      .then((r) => r.json())
      .catch(() => []);
  }
  return indexPromise;
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function render(q) {
  const keyword = q.trim();
  if (!keyword) {
    list.innerHTML = '';
    empty.hidden = false;
    empty.textContent = '输入关键词开始搜索。试试「月球」「黑洞」「嫦娥」「光年」。';
    return;
  }
  const index = await loadIndex();
  const lower = keyword.toLowerCase();
  const hits = index
    .map((item) => {
      const title = String(item.title || '');
      let score = 0;
      if (title.toLowerCase().includes(lower)) score += 10;
      if (String(item.keywords || '').toLowerCase().includes(lower)) score += 5;
      if (String(item.sub || '').toLowerCase().includes(lower)) score += 2;
      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  empty.hidden = hits.length > 0;
  if (!hits.length) {
    empty.textContent = `没有找到「${keyword}」相关内容，换一个更短的关键词试试。`;
    list.innerHTML = '';
    return;
  }

  list.innerHTML = hits
    .map(
      ({ item }) => `<a href="${item.url}">
      <span class="search-result__type">${esc(item.type)}</span>
      <span style="min-width:0"><b>${esc(item.title)}</b><span>${esc(item.sub || '')}</span></span>
      <span style="margin-left:auto;color:var(--ink-4)">→</span>
    </a>`
    )
    .join('');
}

const params = new URLSearchParams(location.search);
const initial = params.get('q') || '';
if (input) input.value = initial;
render(initial);

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = input.value.trim();
  const url = new URL(location.href);
  if (q) url.searchParams.set('q', q);
  else url.searchParams.delete('q');
  history.replaceState(null, '', url);
  render(q);
});
input?.addEventListener('input', () => {
  clearTimeout(input._timer);
  input._timer = setTimeout(() => render(input.value), 220);
});
