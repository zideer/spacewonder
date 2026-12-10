/** 全部文章页：按专题筛选 + 标题搜索 */
const bar = document.querySelector('[data-article-filter]');
const groups = document.querySelector('[data-article-groups]');
const search = document.querySelector('[data-article-search]');
const empty = document.querySelector('[data-filter-empty]');

let activeTopic = 'all';
let keyword = '';

function apply() {
  let visible = 0;
  groups?.querySelectorAll('[data-group]').forEach((group) => {
    const slug = group.dataset.group;
    const topicOk = activeTopic === 'all' || activeTopic === slug;
    let shownInGroup = 0;
    group.querySelectorAll('[data-title]').forEach((item) => {
      const titleOk = !keyword || item.dataset.title.toLowerCase().includes(keyword);
      const show = topicOk && titleOk;
      item.hidden = !show;
      if (show) shownInGroup += 1;
    });
    group.hidden = shownInGroup === 0;
    visible += shownInGroup;
  });
  if (empty) empty.hidden = visible > 0;
}

bar?.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    bar.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    activeTopic = btn.dataset.filter;
    apply();
  });
});

search?.addEventListener('input', (e) => {
  keyword = e.target.value.trim().toLowerCase();
  apply();
});
