# SpaceWonder · 奇妙宇宙探索馆

面向中国小学 1—6 年级的中文宇宙探索网站。用孩子能读懂的语言讲天文，用可以动手的模拟器建立直觉，并把「事实、模型、仍在研究的问题」清楚地分开标注。

- 12 个宇宙专题、123 篇中文科学文章
- 11 个太阳系天体页面（太阳、八大行星、冥王星、月球）
- 8 个互动模拟器：太阳系、宇宙尺度、黑洞、火箭、月相、行星体重、恒星一生、光年
- 24 条航天任务时间线、10 位科学家、50 道宇宙挑战题（6 类，7 枚徽章）
- 12 条「今日宇宙发现」、18 张知识卡、观星指南与探索日志

全站为纯静态页面：原生 HTML / CSS / JavaScript，无前端框架；所有插画均为本地原创的程序化 SVG，不引用任何远程图片。

## 快速开始

```bash
npm install

# 本地开发（生成页面 + Vite dev server）
npm run dev

# 生产构建（生成 170 张 SVG、168 个页面、搜索索引与站点地图）
npm run build

# 预览构建产物
npm run preview        # http://localhost:4173/spacewonder/

# 站点自检：死链、远程图片、meta 与 alt
npm run check

# 生成真实页面截图到 docs/screenshots（需先 build 并运行 preview）
npm run shots
```

## 目录结构

```text
scripts/
  generate-images.mjs     生成全部 SVG 插画与 image-sources.json
  generate-pages.mjs      生成多页面 HTML、search-index.json、sitemap.xml、robots.txt
  check-site.mjs          构建产物自检
  screenshots.mjs         Playwright 截图
  lib/
    art.mjs               专题封面、星球、探测器、Hero、角色、文章头图等 SVG
    icons.mjs             70+ 线性图标
    articles.mjs          文章数据校验与派生字段
    site.mjs              站点头部、抽屉、搜索层、页脚与卡片组件
    pages-*.mjs           各页面模板
src/
  data/                   专题、天体、工具、任务、科学家、挑战、每日知识
    articles/*.json       123 篇文章（按专题分文件）
  styles/                 设计系统、布局、组件、页面、工具、响应式样式
  tools/                  8 个模拟器脚本
  main.js                 导航、搜索、收藏、阅读进度、目录、徽章等全站交互
  pages/                  首页、文章列表、搜索、挑战等页面脚本
public/
  assets/images/          构建生成的 170 张 SVG
  search-index.json       全站搜索索引（161 条）
docs/screenshots/         真实页面截图
```

## 内容与插图说明

- 每篇文章都有年级、阅读时长、标签与「科学要点」，写清哪些是稳定结论、哪些是模型、哪些仍是开放问题（例如暗物质、多重宇宙、霍金辐射）。
- 常见误解在正文中直接纠正：四季来自地轴倾斜、月相不是地球影子、黑洞不是宇宙吸尘器。
- 所有插画由 `scripts/generate-images.mjs` 程序化绘制，是示意画而非真实照片；涉及比例的地方均在页面标注「不是真实比例」。
- 数据只来自公开的天文常识与航天任务资料，不收集任何个人信息；收藏、阅读记录与徽章只保存在浏览器 localStorage。

## 部署

站点按 GitHub Pages 子目录部署，构建 base 为 `/spacewonder/`。构建后把 `dist/` 发布到 GitHub Pages 即可；页面内链接由生成脚本补全 base，静态资源使用根绝对路径交由 Vite 改写。

如果部署到其他路径，构建时传入对应 base：

```bash
node scripts/generate-pages.mjs --base=/your-base/ && npx vite build
```

## 截图

`docs/screenshots/` 内含桌面与手机端首页、专题页、天体页、文章阅读页、挑战页与主要模拟器的真实截图。
