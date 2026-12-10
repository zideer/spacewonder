/**
 * 文章数据加载与校验（仅在构建时使用）
 * 读取 src/data/articles/*.json，统一派生字段并检查必填项。
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const dir = resolve(process.cwd(), 'src/data/articles');
const required = ['slug', 'title', 'topic', 'grade', 'minutes', 'summary', 'hook', 'intro', 'keyPoints', 'sections', 'numbers', 'misconception', 'story', 'quiz', 'extend', 'refs', 'tags'];

let articles = [];

if (existsSync(dir)) {
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    let list;
    try {
      list = JSON.parse(readFileSync(resolve(dir, file), 'utf8'));
    } catch (err) {
      throw new Error(`文章 JSON 解析失败：${file} → ${err.message}`);
    }
    if (!Array.isArray(list)) throw new Error(`${file} 顶层必须是数组`);
    for (const a of list) {
      const missing = required.filter((k) => a[k] == null);
      if (missing.length) throw new Error(`${file} / ${a.slug || '?'} 缺少字段：${missing.join(', ')}`);
      articles.push({
        ...a,
        cover: `/assets/images/articles/${a.slug}.svg`,
        searchText: [a.title, a.summary, a.hook, ...(a.keyPoints || []), ...(a.sections || []).map((s) => s.h), ...(a.tags || [])].join(' '),
      });
    }
  }
}

const seen = new Set();
for (const a of articles) {
  if (seen.has(a.slug)) throw new Error(`文章 slug 重复：${a.slug}`);
  seen.add(a.slug);
}

articles.sort((a, b) => a.slug.localeCompare(b.slug, 'zh-CN'));

export const allArticles = articles;
export const articleBySlug = (slug) => articles.find((a) => a.slug === slug);
export const articlesByTopic = (topic) => articles.filter((a) => a.topic === topic);
export const articleStats = {
  total: articles.length,
  topics: new Set(articles.map((a) => a.topic)).size,
};
