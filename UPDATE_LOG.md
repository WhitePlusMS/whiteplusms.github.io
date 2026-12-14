# 网站更新说明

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
