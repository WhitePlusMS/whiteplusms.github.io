# 网站更新说明

## 2026-12-16 · 精简中英文首页介绍

- dsh-git-graph/.vitepress/theme/Layout.vue 首屏改为介绍提交历史、差异比较和 AI 改动审阅。首页 FAQ、独立 FAQ 和操作权限页已有侧栏写入与模型工具只读说明，保留原文，避免重复。未改功能、安装命令或 README。
- 类型检查、构建及 26 页校验通过。中英文生成页均确认首屏介绍不含 git_graph，FAQ 仍保留相关说明。

## 2026-12-16 · 统一 Git Graph 更新命令

- dsh-git-graph/.vitepress/theme/Install.vue 和 dsh-git-graph/pages 下中英文 dsh-git-graph/install/index.md 将更新命令改为 `dsh plugin --profile web add @whiteplusms/dsh-git-graph@latest`，避免 update --latest 沿用旧本地压缩包。明确该操作将本地压缩包来源切换到 npm。首次安装仍用无版本号命令。未操作本机插件。

## 2026-12-16 · Git Graph 安装与更新分开说明

- dsh-git-graph/.vitepress/theme/Install.vue、InstallCommand.vue、Layout.vue、style.css 让中英文首页和安装指南共用安装 / 更新选择器。默认显示 add，更新显示 update --latest。切换同步调整复制按钮的无障碍名称，清空之前的反馈。
- dsh-git-graph/pages/dsh-git-graph/install/index.md 和 pages/zh/dsh-git-graph/install/index.md 分开说明首次安装、npm 更新、本地压缩包迁移、版本检查与重启，去掉重复执行安装命令即可更新的说明。dsh-git-graph/finish.mjs 检查选择器及默认安装命令，允许安装指南单独出现迁移命令。
- npm run typecheck、npm run build 通过，构建校验 26 页。本地 Chrome 在 1440 和 375 像素宽度对双语首页、安装页共 8 种组合验证安装→更新→安装、复制参数和横向溢出，使用模拟剪贴板。未改本机 DSH 插件。

## 2026-12-15 · 明确 Git Graph 操作权限并优化双语截图加载

- dsh-git-graph/.vitepress/theme/Layout.vue 和 pages 下中英文 comparison、faq 指南明确用户合并推送与模型只读权限，补充版本兼容和提交入口。
- Studio.vue、finish.mjs、package.json 和 package-lock.json 引入构建期 sharp 缩略图，列表使用 WebP，放大保留原始 PNG。中英文首章 10 张图片文件总量均减少约 87%。
- 类型检查、3 项 IndexNow 模拟测试和 26 页构建通过，移动 Chrome 验证双语列表及原图放大。

## 2026-12-15 · Git Graph 官网自动通知 IndexNow

- dsh-git-graph/indexnow.mjs 复用构建校验过的 sitemap.txt，限定到本站中英文 Git Graph 目录。按标题、摘要、正文和链接生成指纹，在部署目录根部写入公开验证文件。首次提交全部网址，之后仅通知新增、修改、删除的网址，跳过空差异。验证文件尚未生效或遇到临时网络错误、403、408、429 和服务端错误时限次重试。
- .github/workflows/pages.yml 将通知放在 Pages 发布成功后独立运行。使用 Actions 制品保留最近一次成功的快照，未获接受时不更新基线。首次或 90 天保留期后无可用快照时全量提交当前页面，无法还原已经删除的历史网址。原有定时同步、插件安装命令和 npm 发布流程不变。
- .gitignore 排除本地快照。dsh-git-graph/indexnow.test.mjs 覆盖增删改、路径限制、摘要和正文指纹、空差异、所有权验证及错误重试。3 项测试、类型检查及双语构建通过。清单为中英文各 13 页，同一快照重复比较为 0 项。实际通知状态以发布任务日志为准。

## 2026-12-15 · 补充 Benchmark 站点地图入口

- dsh-git-graph/pages/public/robots.txt 增加 /whats-a-benchmark/sitemap.xml 声明。保留原站点地图和抓取规则，不修改首页跳转、页面布局或插件。类型检查及 26 个页面构建检查通过，已核对产物保留两条 Sitemap。

## 2026-12-15　精简实机演示标题栏

- 修改 dsh-git-graph/.vitepress/theme/Studio.vue，删除中英文标题栏里的版本号、实录和截图数量及对应样式，减少重复信息。保留标题、完整演示链接、全部素材和安装区版本号。

## 2026-12-15　Git Graph 1.2.1 实机演示

- dsh-git-graph/.vitepress/theme/Studio.vue、chapters.json、Layout.vue、DemoVideo.vue、style.css 用分章实录替换旧功能区，保留交互示例。桌面提供目录，手机提供选择框，支持独立播放、连续播放、原图、方向键和 Esc。
- pages/public/media/{zh,en} 各更新 14 段 1280×840 MP4、14 张 WebP 封面、66 张完整 PNG、2 个旧链接使用的 GIF，并提供 full-tour.mp4。中文 5 分钟，英文约 4 分 33 秒。使用隔离 DSH Web 和示例仓库，沿用本次 1.2.0 未受影响的片段，受影响的弹窗使用与 1.2.1 正式包一致的客户端重录。提交、修改、恢复与撤销在本地执行，远端推送与 PR 等只演示到确认步骤。
- .vitepress/release.json、pages/{zh/,}dsh-git-graph 的双语首页与安装、历史、审阅、分支、仓库、权限、排错、插件对比、AI 审查和变更日志页面、pages/public/llms.txt 更新版本说明、功能边界与素材引用。独立站点发布不会触发插件打包。
- finish.mjs 检查双语视频、封面、截图及完整版入口。类型检查和 26 页构建通过，本机 Chrome 逐项播放 28 段、放大 132 张图片、检查 390px 视口切换，两个完整版均通过 FFmpeg 解码。

## 2026-12-14 · Git Graph 1.0.5 统一安装命令

- 原因：插件 1.0.5 将 DSH 0.2 与 0.3 的兼容范围合并，同一份插件包可供两个系列使用。旧版切换按钮会让用户继续安装 1.0.2。
- `dsh-git-graph/.vitepress/release.json` 同步版本、DSH 和 Node.js 声明。`.vitepress/theme/Install.vue`、`InstallCommand.vue`、`Layout.vue`、`style.css` 删除两个版本选项、命令切换逻辑和对照表样式，首页与指南共用一条不固定版本的命令，更新双语问答。
- `dsh-git-graph/pages/{,zh/}dsh-git-graph/{install,troubleshooting,changelog}/index.md`、中文首页 `pages/zh/dsh-git-graph/index.md`、`pages/public/llms.txt` 与仓库 `README.md` 更新兼容说明，补充实际版本检查、宿主 Node.js 要求与包管理器暂缓选用新包时的下载方法。历史版本信息保留在更新记录中。
- `dsh-git-graph/finish.mjs` 检查双语首页、安装页各有且仅有一条可复制的 npm 安装命令，阻止固定旧版本的指令重新上线。网站仍在独立仓库构建，不操作插件发布流水线。
- 已通过类型检查与静态构建，浏览器验证了中英文首页及安装页的剪贴板内容、26 页四种屏宽布局、语言切换、主题导航和面包屑。发布前需用 npm 的 latest 数据执行同步校验。

- 双语排错页补充两个可在空白宿主上复现的异常，分别为 DSH 0.2.2-alpha.2 的会话创建异常和 0.2.3-alpha.1 的 Cordis 导出缺失，指导用户先恢复宿主可用性。

## 2026-12-14 · 减少双语首页媒体下载，补充产品介绍与问答

- 在 `dsh-git-graph/pages/public/media/{en,zh}/` 为 `commit-diff` 和 `compare-review` 各新增一个 MP4 与一张 WebP 首帧。保留 880 × 528 的演示画面和操作顺序，四段视频与原 GIF 时长相差均不超过 0.01 秒。原 GIF 仍用于指南，原链接不变。
- 新增 `dsh-git-graph/.vitepress/theme/DemoVideo.vue`，修改同目录 `Layout.vue`、`style.css`。首页使用静态缩略图，只展示选中的视频，默认不预加载。普通模式下视频进入可视区域后静音播放，移出后暂停。开启减少动态效果时由用户手动播放。保留播放控件、全尺寸链接与另外两张截图。
- 在 `Layout.vue` 改写中英文首页简介，说明插件用途和审查场景。原有三条问答补充具体操作及权限边界，新增多次提交的审查方法和远端获取说明。五条问题及答案随页面 HTML 直接输出，保留完整 FAQ 指南。
- 修改 `dsh-git-graph/finish.mjs` 检查两种语言的问答数量、预加载属性、静态预览和媒体文件，防止首页重新加载 GIF。根目录 `README.md` 增加转码方法。网站构建无需新增依赖，插件、npm 安装命令和发版工作流均未修改。
- 本地通过类型检查、生产构建、26 页四种宽度检查。Chrome 验证中英文首页首屏无 GIF 和视频请求、滚动播放、减少动态效果、四项演示切换、问答展开、图谱交互、安装复制和移动导航。搜索平台处理结果及线上性能另行核对，不把页面上线计作已收录。

## 2026-12-14 · 修复首页分支断线与光点越界

- 修改 `dsh-git-graph/.vitepress/theme/Branches.vue`。之前入场完成后仍按虚线绘制，宽屏缩放时可见线段比光点路径短。改为仅入场时按路径长度绘制，完成后恢复连续实线，避免六条路径的尾段消失。
- 将左上节点移到绿线与蓝线的交汇处，右上粉线接到绿色节点，左下粉线和右下蓝线的终点对齐各自主线。保留实心圆点、呼吸光晕和悬停标签。
- 在独立构建副本中通过类型检查和 26 页构建校验。Chrome 在 1905、1440、768、390、320 像素宽度核对四处交汇，并对六条光点轨迹分别抽取 20 个位置。未修改插件代码或发布流程。

## 2026-12-14 · 首页分支实心节点与动效

- 更新 `dsh-git-graph/.vitepress/theme/Branches.vue`，把装饰分成左右两幅 SVG。保留六条分支及八个纯色实心节点，按容器尺寸校正圆点比例，避免屏幕拉伸造成椭圆。沿线移动的光点也采用实心填色，无白芯或白边。
- 增加渐变线条、进场绘制、节点光晕、沿线流光、桌面悬停示例标签与轻微视差。小屏收窄两侧装饰，尊重系统减少动态效果选项。组件卸载时清理尺寸观察和指针事件。
- 修改 `dsh-git-graph/.vitepress/theme/style.css`，移除旧版拉伸和重复动画样式，让标题区留白允许指针触达节点，保留文案选择和按钮交互。中英文首页共用组件，不引入依赖或预览控制按钮，不修改插件仓库和 npm 发版。
- 通过类型检查、生产构建和 26 页校验。Chrome 验证 320、390、768、1024、1440 和 1920 像素下的圆点比例、光点、悬停标签、减少动态效果、图标加载、图谱筛选、安装命令复制和移动导航。

## 2026-12-14 · 双语专题、来源核对与搜索优化

- 改写 `dsh-git-graph/pages/{,zh/}dsh-git-graph/` 下的首页、安装、提交历史、分支、差异审阅、多仓库、VS Code 迁移、FAQ 与更新日志。补充实际操作步骤、限制、异常处理及相邻指南链接。保留旧入口与安装命令。
- 新建同目录下的 `ai-code-review`、`git-plugins`、`troubleshooting`、`permissions` 双语专题。用示例说明怎样审查多次提交，按公开说明对比四款 DSH 插件，区分侧栏写操作、模型只读工具与其他授权。对比文中标注了维护者身份、比较依据和实测范围。
- 更新 `dsh-git-graph/.vitepress/theme/Layout.vue`、`style.css`，新增首页专题入口、指南面包屑、文档时间、作者、参考版本与反馈入口。宽屏侧栏可滚动，手机采用两列折叠目录。实机演示注明素材版本。
- 修改 `dsh-git-graph/.vitepress/config.ts`，完善 SoftwareApplication、TechArticle 和 BreadcrumbList 的作者、时间、主题与版本依据。更新 `pages/public/llms.txt` 和 `finish.mjs`，从 18 页扩展到 26 页，构建时检查唯一标题和摘要、规范网址、结构化数据、指南来源、目录及两种地图。
- 修改 `README.md` 记录维护方式。在 `.gitignore` 排除 `local-reports/`，将第三方目录核对清单、推广草稿和可验证的目录修订补丁留在本机，避免把工作材料部署成网页。未向站方发消息或发起外部 PR。
- 通过类型检查、生产构建、70 个站内目标核对、26 页四种宽度检查、专题导航、手机目录、语言切换、图谱及安装复制测试。插件项目、发布工作流和 npm 包未变更。

## 2026-12-14 · 站点地图提交与备用格式

- Google Search Console 和 Bing Webmaster Tools 均已验证根站点，分别提交 `sitemap.xml`。Bing 报告成功处理并发现 18 个网址。Google 实时测试可以访问 XML，初次地图报告仍显示抓取失败，中文产品首页已加入优先抓取队列。发现网址和请求抓取不代表已被收录。
- 修改 `dsh-git-graph/finish.mjs`，用构建中已核对的中英文规范网址生成 UTF-8 纯文本地图 `/sitemap.txt`，每行一个地址，作为 Google 备用提交入口。保留原 XML、语言关联和 robots.txt 中的主地图。两个格式共用页面列表，不单独维护第二套网址。

## 2026-12-14 · Google 和 Bing 站点验证

- 修改根目录 `index.html`，在即时跳转标签之前加入 Google Search Console 和 Bing Webmaster Tools 提供的公开验证标签。验证范围是 https://whiteplusms.github.io/ ，覆盖中英文页面。
- 修改 `dsh-git-graph/.vitepress/config.ts`，构建时从根入口读取两条验证标签，同时输出到实际跳转目标，保留原有的跳转和规范网址。更换个人主页时应保留验证标签。
- 两个平台分别添加本站，使用现有的 `/sitemap.xml`。没有新增统计脚本、访问令牌或插件依赖。

## 2026-12-14 · 官网搜索入口与静态版本对照

- 修改 `dsh-git-graph/.vitepress/theme/Layout.vue`，在中英文首页首段说明 Git Graph 是 DeepSeek Harness Web 的图形化 Git 客户端，并列出可主动执行的合并和推送，避免用户把模型工具的只读限制理解为整个插件的限制。
- 修改同目录的 `Install.vue`、`style.css`，新增 `InstallCommand.vue`。首页保留版本切换，安装指南用静态表格并列展示两组 DSH、Node.js、插件版本和完整安装命令。两处共享同一组数据和复制逻辑，窄屏逐组排列。当前版本从构建数据读取，兼容的 DSH 0.2 系列固定使用 1.0.2。
- 修改 `dsh-git-graph/pages/dsh-git-graph/install/index.md` 和 `pages/zh/dsh-git-graph/install/index.md`，补充双语摘要、带作用域的 npm 来源链接与更新说明。修改 `pages/public/llms.txt`，区分中文首页及安装指南入口。
- 修改 `dsh-git-graph/finish.mjs`，构建后核对两种语言的安装表格均包含两条完整命令，防止后续改动使命令只能通过点击获取。
- 本地通过类型检查、静态构建、54 个站内链接与资源目标检查、320 至 1440 像素宽度检查和双语复制测试。插件仓库的 About 与两份 README 已链接本站，插件提交 `5aec22f` 仅涉及 README。未更改插件发布配置或 npm 包。

## 2026-12-14 · 修复官网示例筛选后图谱消失

- 在已发布的中文首页复现问题。选择 `main` 后有五条提交，左栏只有独立图标，未渲染图谱。另两个分支也存在同样问题。
- 修改 `dsh-git-graph/.vitepress/theme/Graph.vue`。移除仅在未筛选时显示的固定图谱，按可见提交重算行位置及分支列，依据示例中的父提交关系绘制连线。搜索跨过隐藏提交时用虚线表示间隔，单条结果只画节点，无结果时清空图谱。点击节点或对应行可查看差异，选中节点放大。
- 修改 `dsh-git-graph/.vitepress/theme/style.css`。图谱与提交行共用行高，移除手机查看差异时隐藏图谱和其他行的规则，使节点始终对齐。改动仅涉及官网演示。
- 通过类型检查、生产构建和本地 Chrome 测试。覆盖 1440 像素中文页和 390 像素英文页，核对全部分支、main、feature/search、fix/sidebar 的节点与连线数量、节点位置、点击查看差异、放大、搜索和清空恢复。

## 2026-12-14 · Git Graph 官网首版

| 文件 | 修改原因和内容 | 影响 |
| --- | --- | --- |
| `index.html` | 个人主页暂缓，添加即时跳转、备用链接及规范网址 | 根地址进入 `/dsh-git-graph/`，中文入口为 `/zh/dsh-git-graph/` |
| `.github/workflows/pages.yml`、`.gitignore` | 独立构建并发布 GitHub Pages，排除依赖、临时测试、缓存和构建输出 | 仅网站 main、定时或手动触发，不向插件仓库写入或发布 npm |
| `dsh-git-graph/package.json`、`package-lock.json`、`tsconfig.json` | 锁定网站依赖，启用严格类型检查并标记包为私有 | 网站可独立安装、编译，避免误发包 |
| `dsh-git-graph/sync.mjs`、`.vitepress/release.json` | 核对公开 npm 包名、版本、Node.js 及 DSH 要求，再同步本次构建版本 | 首版显示 1.0.4，兼容条件变动时阻止自动覆盖旧站 |
| `dsh-git-graph/.vitepress/config.ts`、`finish.mjs` | 配置双语、规范链接、语言关联、结构化数据、分享卡片、站点地图，复制根入口并检查生成的页面 | 18 个静态页面各有可独立访问的网址 |
| `.vitepress/theme/index.ts`、`types.ts`、`Layout.vue`、`Branches.vue`、`style.css` | 参考发布海报，设计薄荷绿与冰蓝渐变网格、黑色衬线标题、彩色分支线、响应式导航、实机演示和常见问题 | 桌面和手机共享产品视觉，支持减少动效偏好 |
| `.vitepress/theme/Graph.vue`、`Install.vue` | 提供模拟提交图、分支筛选、搜索、差异预览、放大、按版本复制安装命令 | 演示不访问用户仓库，兼容的 DSH 0.2 系列使用插件 1.0.2 |
| `pages/dsh-git-graph/`、`pages/zh/dsh-git-graph/` | 新增中英文首页、安装、提交历史、分支、审阅、多仓库、对比、FAQ 及更新日志 | 从产品页可直接进入对应使用步骤 |
| `pages/public/` | 收录图标、1.0.0 实机动图和截图、中英文分享图、许可、robots.txt 和 llms.txt | 素材由本站提供，方便分享和抓取 |
| `README.md`、`UPDATE_LOG.md` | 记录本地开发、部署方式、素材来源及变更范围 | 后续维护无需在插件仓库操作 |

以上网站子目录相对于 `dsh-git-graph/`。插件源码、安装流程、打包脚本、GitHub Release 和 npm 发布流程均未修改。

本地验证通过类型检查、生产构建、18 页静态检查及 npm audit。Chrome 检查覆盖 320 至 1440 像素布局、根跳转、移动导航、中英文切换、图谱交互、演示切换、安装命令复制与 FAQ。

## 2026-12-14 · 发布核验和语言切换修复

- GitHub Pages 的 github-pages 环境继承了空仓库的初始分支名 `mater`，拒绝首次部署。将本站默认分支和唯一允许部署的分支统一为 `main`。重新运行后部署通过，未调整账号或插件仓库设置。
- 线上根入口跳转成功。中英文共 18 页均返回 HTTP 200，规范地址与页面一致，360 像素下无水平溢出。
- 修改 `dsh-git-graph/.vitepress/theme/Layout.vue`。加载文档时地址栏先切换，旧文档数据随后才更新，立即点击语言可能返回上一篇的译文。现按本次请求的路径生成语言链接。
- 通过类型检查、生产构建、54 个站内目标核对和本地 Chrome 测试。额外将中文分支文档脚本延迟 2.5 秒，在加载中切换语言，确认英文分支页在旧请求结束后仍保持正确。
- 复测发现，先切换语言再立即打开导航时，菜单也可能沿用上一语言。继续调整 `dsh-git-graph/.vitepress/theme/Layout.vue`，让导航语言与切换按钮共用目标路径。本地额外延迟中文首页 1.8 秒，连续切换语言、打开指南、切换文档和返回英文，落点验证通过。
