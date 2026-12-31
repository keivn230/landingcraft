---
name: sitereal-site-standards
description: sitereal 建站规范与操作手册（landingcraft / Poseidon Boat）。凡是编辑本站页面、组件、模板、弹窗、样式、集合、站点设置，或做规范审计、发布前回归、清理缓存时，先按此执行；所有改动走 sitereal MCP 工具（sitereal_*）并保持画布模型 site.sitereal 为唯一源。
---

# sitereal 建站规范（landingcraft）

## 0. 一句话

`D:/sitereal/landingcraft/site.sitereal` 画布模型是唯一源；所有改动走 `sitereal_*` MCP 工具；产物是真实 Astro 文件。规则分两层：sitereal 的 house rules（工具 `sitereal_guide` 的权威文本）+ 本项目已定型的约定（本文 §3）。

## 1. 每个会话的开场顺序

1. `sitereal_guide`（不传参，读一次全文规则）→ `sitereal_start`（本项目令牌、组件、模板、内容类型、页面、可插入部件，以及写入检查规则）。
2. 按题材再读 `sitereal_guide({ topic })`：`nav carousel search forms popups consent motion content sources shop seo languages media files`。
3. 动任何东西前：`sitereal_history`（带 `since`）→ `sitereal_get_page`（outline）→ 写前再读一次；`rev` 不匹配会被拒绝，被拒后重读再改，不盲合并、不"还原"旧版本。
4. 耗时步骤前先 `sitereal_working({ note, route })`，画布会显示你在做什么。

## 2. 五条硬规则（sitereal house rules 摘要）

1. **先读后写**：history → 读 → 比对 → 写；小步保存；不确定是否被改过就直说。
2. **设计系统令牌优先**：颜色只用角色（`primary secondary tertiary accent base neutral` + `success warning info danger` + `white black` 及 `--primary-100…600`、`--primary-10…90`、`--text-color`、`--heading-color`、`--surface` 等），不发明颜色；文字由设计系统决定，最多写一条 `font-size: var(--h3)` 这种步进，不写 line-height / letter-spacing / font-family / font-weight / text-wrap / measure；间距用 `--space-*` / `--section-space-*` / `--content-spacing` / `--container-spacing` / `--grid-gap` / `--site-padding`；`--site-padding` 只给 Section，Container 只管 `--content-width` 和节奏。
3. **复用优先**：跨页区块 → 组件（`component` + `props` 或 `<Tag />`）；header/footer 只在 Base 模板（`applyTo: { all: true }`），不在页面里；多处打开的弹窗 → popup；投递配置 → form；跨页类 → 全局样式表（`sitereal_styles`）；相同子树写第二遍就停下来改成组件。
4. **BEM**：每个节点都有 class；`block` / `block__element` / `block--modifier`（modifier 与 block 并存）；不嵌套 block（两个下划线只出现一次）；首类即选择器；`name` 与 block 一致；Loop / Condition / 组件实例不穿 class。
5. **嵌套 CSS**：每个元素一条顶层规则，key = 自身主选择器（`#id` → 首类 → part 的 `builder-data-element`）；`:hover` / `::after` / `& > svg` / `@media` / `@container` 全部用 `&` 嵌在规则内；不新建 "custom" stylesheet；不写 inline `style`；媒体查询不得另起顶层块去覆盖别处的规则。

## 3. 本项目（landingcraft / Poseidon Boat）既定约定

- **画布唯一源**：不手改 `site.sitereal`，不手改生成的 `src/pages/**`、`src/components/**`、`src/layouts/**`、`src/styles/generated/**`。手写文件（`BaseHead.astro`、`src/data/*.ts`、`src/styles/starwind.css`、`functions/`、`public/scripts/`）可改，但内容要与画布口径一致。
- **样式口径**：完全采用 sitereal 默认设计系统令牌，不恢复旧站 `:root` 覆盖或旧视觉值；canvas CSS lint 保持 0 warning。
- **零 astro-code**：页面与 Base 模板里没有 `astro-code` 节点，只有 Loops、组件实例和画布原生组件。项目数据经页面 `frontmatter` 派生常量传入组件（如 `homeModels`、`certificateItems`、`introGroups`、`relatedProductItems`）；header/footer 菜单 loop sitereal data sources（`application-menu`、`product-menu`）。
- **模板与布局**：只有一个模板 `Base`（`applyTo: { all: true }`，含 header / footer / `<main>` / 弹窗挂载）；`/404` 继承 Base，不建独立布局。popup `inquiry-modal`（`showOn: all`）由引擎注入，**不要在页面里手动挂**。
- **组件锚点 id**：带 "Anchor id"（`id:text`）prop 的 7 个组件（`certificates`、`faq`、`company-intro`、`related-products`、`video-block`、`company-advantages`、`company-advantages-compact`）实例必须传页内唯一的 BEM slug，否则渲染出 `<section id="">`。
- **字重 400 / 700**（用户明确要求）：`framework.config.headingWeight: 700`、`buttons.tokens.font-weight: 700`；另 3 条 BEM 规则覆盖 part 默认 500/600 —— `.site-header__link`、`.inquiry-modal__field-label`、`.contact-form__field label`。这 3 条 lint 提示属"用户要求"例外，保留。
- **法务页**：`site.legal.privacy = "privacy-policy"`（引擎键 `imprint / privacy / terms / cookies`），head 输出 `<link rel="privacy-policy" href="/privacy-policy" />`。隐私政策里 Cloudflare Workers 托管表述是待用户决定的法律文本，不擅自改。
- **SEO**：标题/描述覆盖在 `src/data/old-meta.ts`（title ≤ 60、description ≤ 160）；JSON-LD 由 `src/data/old-jsonld.ts`、`seo.ts`、`BaseHead.astro` 输出；`verify_seo.js` 必须 `jsonldDiff 0`；`/thank-you` 有意 `noindex`（`review` 里那条 info 是预期的）；`site.seo` 开 sitemap/robots 与默认 `ogImage`。
- **字体**：Inter 400/700 由 sitereal 引擎安装（`site.fonts`，`framework.css` 顶部生成 `@font-face`，文件在 `public/fonts/inter/{400,700}.woff2`）；preload 走 `site.headers` 的 `Link` 规则。不要再建 `src/styles/fonts.css`。
- **内容集合**：4 个 `storage: files` 集合 `blog / product / products / application`，条目在 `src/entries/<集合>/*.json`；集合模块 `src/data/{blog,product,products,application}.js` 供 `content.ts` 等派生。**没有数据库、没有 SCF 字段**。
- **表单**：`form-g7x8u5`（`inquiry-modal` 弹窗）与 `contact-page-form`（`/contact-us`），`post: external` → webhook `/api/inquiry`（`functions/api/inquiry.js`，Resend）。投递只改 `sitereal_forms`，不在页面里写投递脚本。
- **托管**：Cloudflare Workers，`wrangler.jsonc` 指向 `./dist`、`not_found_handling: "404-page"`、`html_handling: "force-trailing-slash"`（有意保留，`deploy_check` 的那条建议告警是已知权衡）。响应头来自 `site.headers`（引擎写 `public/_headers`），旧 WordPress 301 在 `public/_redirects`。
- **发布**：commit / push 由用户在 sitereal app 内完成；助手不 `git push`、不自行 `npm install` 更新包、不更换 Node。
- **资源**：图片在 `public/uploads`（`site.folders.uploads` 指向 `src/assets/uploads` 时以实际目录为准），`public/scripts/{nav,popup,form,video}.js` 为站点脚本，均被引用；`starwind` 是注册库（`site.libraries.starwind`），保留。

## 4. 编辑操作速查

- `sitereal_edit({ page | component | template | popup | stylesheet, rev, ops })`，op 类型：`set`（text/classes/attrs/name/tag/html/props/loop/cond/hide/dated；attrs 与 props 逐键合并，`null` 删键）、`replace`、`insert`（html / element / node，配 parent / index / before / after）、`remove`、`move`、`rule`（selector + css，写进目标自己的 sheet；`css: null` 删规则）、`fields`（title / seo / js / props / applyTo / placement …）。
- 只有从零建整页才用 `sitereal_save_page({ route, title, root, seo? })`；其余优先 `sitereal_edit`。整对象保存（组件/模板/弹窗/片段/变量）只在新建时整份提交，改已有对象用 op。
- 改模板、片段、全局样式、变量、framework、站点设置后，引擎会自动重发所有页面，不需要逐页重存。
- 每次写入返回新 `rev`、新节点 outline 和 `warnings` —— 先把 `warnings` 修完再继续。
- 新建节点必须带 `builder-data-element`（设计系统样式挂在属性上，不在 class 上）；`text` 支持 `&shy;`、`&nbsp;`、`<br>`、`<wbr>`，其余标记走 `html`。
- 代码/表达式/脚本/密钥类内容会被引擎挂起等用户在 app 内允许：告知用户等待，再发同样的调用，不换写法绕过。

## 5. CSS 细则（本项目口径）

- 只写令牌：颜色、间距、字号、圆角、阴影、焦点环、动效时长/缓动全部用变量；原始 px 仅限刻度确实没有的（1px hairline、3px 图标偏移），能用 `em` 就用 `em`。
- 逻辑属性：`inline-size`、`block-size`、`margin-inline`、`padding-block`、`inset-block-start`、`border-inline-start`。
- 禁裸标签选择器、禁 `!important`、禁自造 id 选择器、禁 `transition: all`（指名属性 + motion 令牌）、禁 `transform` 简写（用 `translate` / `scale` / `rotate`，避免与 motion runtime 抢槽位）、禁 utility 类。
- 布局优先 grid / flex（`repeat(auto-fit, minmax(…, 1fr))` + 流式 `clamp()` 令牌），断点只用于排布方式变化；`prefers-reduced-motion` 必须尊重。
- part（nav / carousel / search / form 部件 / popup / consent）的默认样式在 `framework.css` 的 `:where()` 零特异性规则里：用 BEM class 规则覆盖，**不要**写 `[builder-data-element="…"]` 规则。
- 纹理 = `texture--noise` 类 + 元素自身规则里调 `--texture-*`；主题 = 区域上的 `theme--dark` 类；无障碍工具 = `.clickable-parent` / `.clickable-link` / `.clickable-above` / `.focus-parent` / `.accessibly-hidden` / `.hidden-until-focus` / `.tap-target` 类，不重写规则。

## 6. 无障碍与 SEO 底线

每页恰好一个 `h1`、heading 不跳级（要小就用尺寸令牌，不改标签）；landmark 由模板提供（header / nav / footer / main），不重复 `main`；链接去某处、按钮做某事；控件都有可访问名（纯图标按钮加 `aria-label` + `.tap-target`）；链接文本说明去向；焦点环只能换令牌不能删；颜色不是唯一信号（对比度正文 4.5:1、大字与 UI 边框 3:1）；ARIA 只补 HTML 没有的语义，不碰 runtime 已接线的属性（`aria-expanded`、`aria-controls`、`aria-modal`、`aria-current`）；DOM 顺序即键盘顺序；外链 `target="_blank"` 带 `rel="noopener"`。

## 7. 审计与回归（改动后 / 发布前必跑）

工具面（按序）：

1. `sitereal_build_check({ run: true })` —— 必须 `ok`、0 issues；
2. `sitereal_review` —— 目标 100 / 100 / 100，只允许 `/thank-you` noindex 那条 info；
3. `sitereal_deploy_check`（或 FTP 用 `sitereal_export_check`）—— 只允许已知的 `force-trailing-slash` 告警；
4. `sitereal_consent_scan` —— 0 findings；
5. `sitereal_forms` / `sitereal_sources` / `sitereal_site` 核对表单、数据源、法务页与 headers。

本地只读审计脚本（`D:/workbuddy AI/stiereal/_scan/`，node 直接跑）：

- `audit_spec.js` —— 画布硬规范：缺 `builder-data-element`、`astro-code`、inline style、字面色、`!important`、裸标签、顶层 `@media`、`transition: all`、`transform` 简写、`emitted` 完整性；
- `audit_full.js` —— 画布 + 构建产物综合核对（header/footer 唯一性、重复 id、断链、alt、heading、JSON-LD 等）；
- `check_links.js`（内链断链 0）、`check_a11y.js`（只允许 71 个 honeypot `company` 输入）、`check_css_usage.js`（死类 / 字面尺寸）、`verify_seo.js`（69 页对照旧站：`jsonldDiff 0`，`metaDiff` 为既有标题/描述/og:image 优化）。

2026-12-30 末基线（用于对比漂移）：71 个 HTML（69 索引页 + 404 + thank-you）、13 个页面设计（9 公开 + 4 entry）、14 组件、1 模板、1 popup、0 snippet、702 节点、248 条 CSS 规则（2026-12-31 合并 header 状态规则后）、`emitted` 107（5 个 `*` 手工定制：`Base.astro`、`404.astro`、`about-us.astro`、`index.astro`、`thank-you.astro`）；断链 0、空 alt 0、heading 跳级 0、desc>160 0、title>60 仅 26 篇博客 entry。

注意：`review` / `build_check` 会在后台重写 `.sitereal/check-dist`，**不要并发**跑链接/产物检查；全部跑完清掉缓存（见 §8）。

## 8. 清理规范

- 可删：`dist/`、`.sitereal/check-dist/`、`.astro/`、`node_modules/.{astro,vite,cache}`、`.sitereal/review-live.json`、`.sitereal/review-trend.json`、`site.sitereal.bak`、空目录、未被引用的资产/脚本。
- 必须保留（引擎活状态）：`.sitereal/{base,base-for,ours-for}`（三路合并 guard 基线，与 `emitted` 一一对应）、`history.index`（画布撤销历史）、`icons`、`libraries`、`sources`、`emitted-by`、`guard-deletions`、`repo-host-files.json`、`rows-runner.mjs`、`tailwind-runner.mjs`；`starwind` 注册库；git 历史。
- 数据库 / SCF：本项目未安装数据库，`site.sitereal` 无 `database` 键，4 个集合均 `storage: files`；若出现 database / SCF 字段或迁移残留，按过时内容清掉。
- 工作区 `D:/workbuddy AI/stiereal` 下的 `old_index.html` 与 `_scan/` 是审计工具区，不属于网站项目，默认不动。

## 9. 明确禁止

- 手改 `site.sitereal`、生成的 `.astro`、`src/styles/generated/*.css`；往 `framework.css` 写规则。
- inline `style`、`!important`、裸标签选择器、`transition: all`、`transform` 简写、顶层 `@media` 覆盖、自造颜色/字号/间距、utility 类。
- 在页面里建 header/footer、复制弹窗、手动挂 `inquiry-modal`。
- 组件实例漏传 `id` prop 导致 `<section id="">`。
- 未经用户确认改法律文本、改品牌色、改设计系统全局参数（要改先说明影响面并询问）。
- 助手自行 `git push`、安装/升级依赖包、更换 Node 版本。
- 审计/构建进行中并发读 `.sitereal/check-dist`。

## 10. 收尾

- 告诉用户改了哪些页面、命名了什么、影响面；有未决项（如隐私政策托管表述）单独列出。
- 把有长期价值的结论追加到工作区记忆 `D:/workbuddy AI/stiereal/.workbuddy-ai/memory/YYYY-MM-DD.md`。
