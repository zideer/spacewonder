/**
 * SpaceWonder 全局交互
 * 负责导航、搜索、收藏、阅读记录、阅读进度与本地探索日志。
 */

const BASE = (document.querySelector('meta[name="sw-base"]')?.content || '/').replace(/\/?$/, '/');
const KEY = {
  favorites: 'spacewonder:favorites',
  history: 'spacewonder:history',
  quiz: 'spacewonder:quiz',
};

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* 忽略存储失败（隐私模式） */
  }
}

function toast(message) {
  let el = $('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('is-visible'), 2200);
}

export const store = {
  favorites: () => read(KEY.favorites, []),
  isFavorite: (slug) => read(KEY.favorites, []).includes(slug),
  toggleFavorite(slug) {
    const list = read(KEY.favorites, []);
    const i = list.indexOf(slug);
    if (i >= 0) {
      list.splice(i, 1);
      write(KEY.favorites, list);
      return false;
    }
    list.unshift(slug);
    write(KEY.favorites, list.slice(0, 120));
    return true;
  },
  history: () => read(KEY.history, []),
  addHistory(item) {
    const list = read(KEY.history, []).filter((x) => x.slug !== item.slug);
    list.unshift({ ...item, time: Date.now() });
    write(KEY.history, list.slice(0, 80));
  },
  quiz: () => read(KEY.quiz, {}),
  saveQuiz(cat, score, total) {
    const data = read(KEY.quiz, {});
    const prev = data[cat] || { best: 0, times: 0 };
    data[cat] = { best: Math.max(prev.best, score), total, times: prev.times + 1, last: Date.now() };
    write(KEY.quiz, data);
  },
};

/* ---------- 页头滚动 ---------- */

const header = $('[data-site-header]');
const onScroll = () => {
  header?.classList.toggle('is-stuck', window.scrollY > 12);
  $('[data-to-top]')?.classList.toggle('is-visible', window.scrollY > 700);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
$('[data-to-top]')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- 抽屉 ---------- */

const drawer = $('#site-drawer');
const openDrawer = () => {
  drawer?.setAttribute('data-open', 'true');
  drawer?.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('[data-drawer-open]')?.setAttribute('aria-expanded', 'true');
  $('[data-drawer-close]', drawer)?.focus();
};
const closeDrawer = () => {
  drawer?.removeAttribute('data-open');
  drawer?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  $('[data-drawer-open]')?.setAttribute('aria-expanded', 'false');
};

$('[data-drawer-open]')?.addEventListener('click', openDrawer);
$('[data-drawer-close]')?.addEventListener('click', closeDrawer);
$('.drawer', document)?.addEventListener('click', (e) => {
  if (e.target.classList.contains('drawer')) closeDrawer();
});

/* ---------- 导航下拉（点击 + 键盘） ---------- */

$$('[data-menu] > button').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = btn.closest('[data-menu]');
    const open = item.getAttribute('data-open') === 'true';
    $$('[data-menu]').forEach((m) => {
      m.removeAttribute('data-open');
      $('button', m)?.setAttribute('aria-expanded', 'false');
    });
    if (!open) {
      item.setAttribute('data-open', 'true');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-menu]')) {
    $$('[data-menu]').forEach((m) => {
      m.removeAttribute('data-open');
      $('button', m)?.setAttribute('aria-expanded', 'false');
    });
  }
});

/* ---------- 搜索 ---------- */

const searchOverlay = $('#search-overlay');
const searchInput = $('[data-search-input]');
let searchIndex = null;

async function loadIndex() {
  if (searchIndex) return searchIndex;
  try {
    const res = await fetch(`${BASE}search-index.json`, { cache: 'force-cache' });
    searchIndex = await res.json();
  } catch {
    searchIndex = [];
  }
  return searchIndex;
}

function renderResults(q) {
  const box = $('[data-search-results]');
  if (!box) return;
  const query = q.trim();
  if (!query) {
    box.innerHTML = `<p class="search-hint">热门搜索：
      <a href="${BASE}search/?q=月球">月球</a> ·
      <a href="${BASE}search/?q=黑洞">黑洞</a> ·
      <a href="${BASE}search/?q=嫦娥">嫦娥</a> ·
      <a href="${BASE}search/?q=光年">光年</a> ·
      <a href="${BASE}search/?q=土星">土星</a></p>`;
    return;
  }
  loadIndex().then((index) => {
    const lower = query.toLowerCase();
    const hits = index
      .map((item) => {
        let score = 0;
        const title = String(item.title || '');
        const sub = String(item.sub || '');
        if (title.toLowerCase().includes(lower)) score += 10;
        if (String(item.keywords || '').toLowerCase().includes(lower)) score += 4;
        if (sub.toLowerCase().includes(lower)) score += 2;
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    if (!hits.length) {
      box.innerHTML = `<div class="search-empty">没有找到「${escapeHTML(query)}」相关的页面。<br>试试更短的关键词，例如「月球」「火箭」「望远镜」。</div>`;
      return;
    }
    box.innerHTML = hits
      .map(
        ({ item }) => `<a class="search-result" href="${item.url}">
        <span class="search-result__type">${escapeHTML(item.type)}</span>
        <span style="min-width:0">
          <span class="search-result__title">${escapeHTML(item.title)}</span>
          <span class="search-result__sub">${escapeHTML(item.sub || '')}</span>
        </span>
      </a>`
      )
      .join('');
  });
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

$('[data-search-open]')?.addEventListener('click', () => {
  searchOverlay?.setAttribute('data-open', 'true');
  searchOverlay?.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  searchInput?.focus();
  renderResults(searchInput?.value || '');
});

const closeSearch = () => {
  searchOverlay?.removeAttribute('data-open');
  searchOverlay?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

$('[data-search-close]')?.addEventListener('click', closeSearch);
searchOverlay?.addEventListener('click', (e) => {
  if (e.target === searchOverlay) closeSearch();
});
$('[data-search-form]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = searchInput?.value.trim();
  if (q) window.location.href = `${BASE}search/?q=${encodeURIComponent(q)}`;
});
searchInput?.addEventListener('input', (e) => renderResults(e.target.value));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSearch();
    closeDrawer();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    $('[data-search-open]')?.click();
  }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) {
    e.preventDefault();
    $('[data-search-open]')?.click();
  }
});

/* ---------- 收藏 ---------- */

function paintFavorites() {
  const count = store.favorites().length;
  $$('[data-count-fav]').forEach((el) => {
    el.textContent = count ? String(count) : '';
    el.dataset.count = String(count);
  });
  $$('[data-fav]').forEach((btn) => {
    const slug = btn.dataset.fav;
    const on = store.isFavorite(slug);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = on ? '取消收藏' : '收藏这篇文章';
  });
}

$$('[data-fav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const slug = btn.dataset.fav;
    const on = store.toggleFavorite(slug);
    paintFavorites();
    toast(on ? '已加入收藏，可在「我的探索日志」查看' : '已取消收藏');
  });
});

/* ---------- 阅读记录 ---------- */

const articleMeta = $('[data-article-slug]');
if (articleMeta) {
  store.addHistory({
    slug: articleMeta.dataset.articleSlug,
    title: articleMeta.dataset.articleTitle,
    topic: articleMeta.dataset.articleTopic,
    href: location.pathname,
  });
}

function paintHistory() {
  const box = $('[data-history-list]');
  if (!box) return;
  const items = store.history().slice(0, 10);
  if (!items.length) {
    box.innerHTML = `<div class="log-empty">还没有阅读记录。打开任意一篇文章，阅读进度会自动保存在这台设备上。</div>`;
    return;
  }
  box.innerHTML = items
    .map(
      (it) => `<a class="article-row" href="${it.href}">
        <span class="article-row__media" aria-hidden="true" style="display:grid;place-items:center;background:rgba(255,255,255,.04);font-size:1.2rem">✦</span>
        <span><h3>${escapeHTML(it.title)}</h3><p class="article-row__meta">${new Date(it.time).toLocaleDateString('zh-CN')} 阅读</p></span>
        <span class="article-row__arrow">→</span>
      </a>`
    )
    .join('');
}

/* ---------- 阅读进度条与目录 ---------- */

const progress = $('[data-read-progress]');
const articleBody = $('[data-article-body]');
if (progress && articleBody) {
  const update = () => {
    const rect = articleBody.getBoundingClientRect();
    const total = rect.height - window.innerHeight * 0.4;
    const passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.25, 0), Math.max(total, 1));
    progress.style.width = `${(passed / Math.max(total, 1)) * 100}%`;
  };
  update();
  window.addEventListener('scroll', update, { passive: true });

  const heads = $$('h2[id]', articleBody);
  const links = $$('.toc a');
  if (heads.length && links.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) => a.classList.toggle('is-active', a.hash === `#${entry.target.id}`));
          }
        });
      },
      { rootMargin: '-18% 0px -70% 0px' }
    );
    heads.forEach((h) => obs.observe(h));
  }
}

/* ---------- 探索日志 ---------- */

function paintLog() {
  const page = $('[data-log-page]');
  if (!page) return;
  const history = store.history();
  const favorites = store.favorites();
  const quiz = store.quiz();
  const uniqueTopics = new Set(history.map((h) => h.topic));

  const readCount = $('[data-log-read]');
  if (readCount) readCount.textContent = String(history.length);
  const favCount = $('[data-log-fav]');
  if (favCount) favCount.textContent = String(favorites.length);
  const topicCount = $('[data-log-topics]');
  if (topicCount) topicCount.textContent = String(uniqueTopics.size);

  const bar = $('[data-log-progress]');
  if (bar) {
    const pct = Math.min(100, Math.round((uniqueTopics.size / 12) * 100));
    bar.style.width = `${pct}%`;
    const label = $('[data-log-progress-label]');
    if (label) label.textContent = `${uniqueTopics.size} / 12 个专题`;
  }

  const quizTimes = Object.values(quiz).reduce((n, q) => n + (q.times || 0), 0);
  const quizCount = $('[data-log-quiz]');
  if (quizCount) quizCount.textContent = String(quizTimes);

  const earned = {
    'moon-explorer': history.filter((h) => h.topic === 'earth-moon').length >= 3 || (quiz.moon?.best || 0) >= 3,
    'solar-traveler': history.filter((h) => h.topic === 'solar-system').length >= 5,
    'star-observer': history.filter((h) => h.topic === 'stars').length >= 5,
    'galaxy-explorer': history.filter((h) => h.topic === 'galaxies').length >= 4,
    'black-hole-researcher': (quiz.blackhole?.best || 0) >= 8,
    'china-space-expert': history.filter((h) => h.topic === 'china-space').length >= 5,
    'universe-master': quizTimes >= 5,
  };
  $$('[data-badge]').forEach((el) => {
    const on = !!earned[el.dataset.badge];
    el.classList.toggle('is-earned', on);
    const mark = $('[data-badge-state]', el);
    if (mark) mark.textContent = on ? '已获得' : '未完成';
  });

  const favBox = $('[data-fav-list]');
  if (favBox) {
    if (!favorites.length) {
      favBox.innerHTML = `<div class="log-empty">还没有收藏。点击文章末尾的「收藏」按钮，把喜欢的内容收进日志。</div>`;
    } else {
      favBox.innerHTML = favorites
        .slice(0, 20)
        .map(
          (slug) => `<a class="search-result-list__item" href="${BASE}articles/${slug}/" style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;border:1px solid var(--line);font-size:.85rem">
            <span style="color:var(--gold)">✦</span><span>${slug}</span><span style="margin-left:auto;color:var(--ink-4)">→</span>
          </a>`
        )
        .join('');
    }
  }
}

/* ---------- 页面初始化 ---------- */

paintFavorites();
paintHistory();
paintLog();

const favPage = $('[data-fav-page]');
if (favPage && !store.favorites().length) {
  favPage.innerHTML = `<div class="log-empty">还没有收藏。阅读文章时点击「收藏」，这里就会出现你的专属清单。</div>`;
}

/* 移动端点击后关闭抽屉 */
$$('.drawer__link, .drawer__cta').forEach((a) => a.addEventListener('click', closeDrawer));
