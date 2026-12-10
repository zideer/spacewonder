/** 首页：按日期轮换宇宙发现与每日问题 */
import { discoveries } from '../data/daily.js';
import { questions } from '../data/challenges.js';

const dayOfYear = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now - start) / 86400000);
};

const today = document.querySelector('[data-today]');
if (today) {
  const d = discoveries[dayOfYear() % discoveries.length];
  const set = (sel, text) => {
    const el = today.querySelector(sel);
    if (el) el.textContent = text;
  };
  set('[data-today-date]', d.date);
  set('[data-today-title]', d.title);
  set('[data-today-text]', d.text);
  const link = today.querySelector('[data-today-link]');
  if (link) link.href = `${document.querySelector('meta[name="sw-base"]')?.content || '/'}articles/${d.slug}/`;
  const day = today.querySelector('[data-today-day]');
  if (day) day.textContent = String(new Date().getDate());
  const month = today.querySelector('[data-today-month]');
  if (month) month.textContent = `${new Date().getMonth() + 1} 月`;
  const tag = today.querySelector('.today__tag');
  if (tag) {
    const icon = tag.querySelector('svg');
    tag.textContent = '';
    if (icon) tag.appendChild(icon);
    const span = document.createElement('span');
    span.textContent = ` ${d.date} · ${d.tag}`;
    tag.appendChild(span);
  }
}

const qBox = document.querySelector('[data-daily-question]');
if (qBox) {
  qBox.textContent = questions[dayOfYear() % questions.length].q;
}
