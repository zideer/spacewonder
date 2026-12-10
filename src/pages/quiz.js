/** 宇宙挑战：每日一题、随机 8 题、分类挑战 */
import { questions, challengeCategories, questionsByCat } from '../data/challenges.js';

const BASE = (document.querySelector('meta[name="sw-base"]')?.content || '/').replace(/\/?$/, '/');
const startBox = document.getElementById('quiz-start');
const panel = document.getElementById('quiz-panel');
const dailyQ = document.getElementById('daily-question');
const dailyExplain = document.getElementById('daily-explain');

const dayIndex = (() => {
  const now = new Date();
  return Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
})();

const dailyQuestion = questions[dayIndex % questions.length];
if (dailyQ) dailyQ.textContent = dailyQuestion.q;
if (dailyExplain) dailyExplain.textContent = '点击开始，选择一个答案，马上看到解析。';

let state = { list: [], i: 0, score: 0, mode: 'daily', cat: 'daily', answered: false };

function saveQuiz(cat, score, total) {
  try {
    const data = JSON.parse(localStorage.getItem('spacewonder:quiz') || '{}');
    const prev = data[cat] || { best: 0, times: 0 };
    data[cat] = { best: Math.max(prev.best, score), total, times: prev.times + 1, last: Date.now() };
    localStorage.setItem('spacewonder:quiz', JSON.stringify(data));
    document.querySelectorAll('[data-log-quiz]').forEach((el) => {
      el.textContent = String(Object.values(data).reduce((n, q) => n + (q.times || 0), 0));
    });
  } catch {
    /* 忽略 */
  }
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function start(mode, cat) {
  if (mode === 'daily') {
    state = { list: [dailyQuestion], i: 0, score: 0, mode, cat: 'daily', answered: false };
  } else if (mode === 'cat') {
    const pool = shuffle(questionsByCat(cat)).slice(0, 8);
    state = { list: pool, i: 0, score: 0, mode, cat, answered: false };
  } else {
    state = { list: shuffle(questions).slice(0, 8), i: 0, score: 0, mode, cat: 'random', answered: false };
  }
  startBox.hidden = true;
  panel.hidden = false;
  renderQuestion();
}

function renderQuestion() {
  const q = state.list[state.i];
  const catName = challengeCategories.find((c) => c.slug === q.cat)?.name || '宇宙知识';
  const total = state.list.length;
  panel.innerHTML = `<div class="quiz-panel__head">
      <span>${catName} · 第 <b>${state.i + 1}</b> / ${total} 题</span>
      <span>得分 <b>${state.score}</b></span>
    </div>
    <div class="progress-track" style="margin-bottom:20px"><i style="width:${((state.i + (state.answered ? 1 : 0)) / total) * 100}%"></i></div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options" role="group" aria-label="选项">
      ${q.options
        .map(
          (opt, idx) => `<button class="quiz-option" type="button" data-idx="${idx}">
        <span class="quiz-option__key">${String.fromCharCode(65 + idx)}</span>
        <span>${opt}</span>
      </button>`
        )
        .join('')}
    </div>
    <div class="quiz-feedback" id="quiz-feedback" hidden></div>
    <div class="quiz-actions">
      <button class="btn btn--sm btn--ghost" type="button" id="quiz-quit">退出</button>
      <button class="btn btn--sm btn--primary" type="button" id="quiz-next" hidden>${state.i + 1 === total ? '查看结果' : '下一题'}</button>
    </div>`;

  panel.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => choose(Number(btn.dataset.idx)));
  });
  document.getElementById('quiz-quit').addEventListener('click', quit);
  document.getElementById('quiz-next').addEventListener('click', next);
}

function choose(idx) {
  if (state.answered) return;
  const q = state.list[state.i];
  state.answered = true;
  const correct = idx === q.answer;
  if (correct) state.score += 1;

  panel.querySelectorAll('.quiz-option').forEach((btn) => {
    const i = Number(btn.dataset.idx);
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('is-correct');
    if (i === idx && !correct) btn.classList.add('is-wrong');
    if (i === q.answer && correct) btn.classList.add('is-correct');
  });

  const fb = document.getElementById('quiz-feedback');
  fb.hidden = false;
  fb.innerHTML = `<b>${correct ? '答对了！' : '再想一想。'}</b> 正确答案是 ${String.fromCharCode(65 + q.answer)}：${q.options[q.answer]}。<br>${q.explain}`;
  document.getElementById('quiz-next').hidden = false;
  document.querySelector('.quiz-panel__head span:last-child').innerHTML = `得分 <b>${state.score}</b>`;
}

function next() {
  if (state.i + 1 < state.list.length) {
    state.i += 1;
    state.answered = false;
    renderQuestion();
  } else {
    result();
  }
}

function result() {
  const total = state.list.length;
  const pct = Math.round((state.score / total) * 100);
  saveQuiz(state.cat, state.score, total);
  let title = '继续加油，宇宙很大';
  if (pct >= 90) title = '宇宙知识达人！';
  else if (pct >= 70) title = '很棒的探索者';
  else if (pct >= 50) title = '已经掌握了一半';

  panel.innerHTML = `<div class="quiz-result">
    <p class="eyebrow" style="justify-content:center">Result</p>
    <h2>${title}</h2>
    <div class="quiz-result__score">${state.score} / ${total}</div>
    <p>正确率 ${pct}%。解析比分数更重要，回到文章里再看看没掌握的概念吧。</p>
    <div class="result-bars">
      <div><span><span>本次成绩</span><span>${pct}%</span></span><div class="progress-track"><i style="width:${pct}%"></i></div></div>
    </div>
    <div class="btn-row" style="justify-content:center">
      <button class="btn btn--primary" type="button" id="quiz-again">再挑战一次</button>
      <a class="btn btn--ghost" href="${BASE}exploration-log/">查看我的日志</a>
      <a class="btn btn--ghost" href="${BASE}challenges/">返回挑战首页</a>
    </div>
  </div>`;
  document.getElementById('quiz-again').addEventListener('click', () => {
    start(state.mode === 'cat' ? 'cat' : state.mode === 'random' ? 'random' : 'daily', state.cat);
  });
}

function quit() {
  panel.hidden = true;
  startBox.hidden = false;
}

document.querySelectorAll('[data-start]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.start;
    start(mode, btn.dataset.cat || 'all');
  });
});
