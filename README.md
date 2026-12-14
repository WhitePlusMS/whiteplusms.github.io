# WhitePlusMS.github.io

[Git Graph](https://whiteplusms.github.io/dsh-git-graph/) · [中文官网](https://whiteplusms.github.io/zh/dsh-git-graph/) · [插件源码](https://github.com/WhitePlusMS/dsh-git-graph)

这个仓库只维护网站。根目录的 `index.html` 自动跳转至 Git Graph 英文页。将来上线个人主页时，替换根入口即可保留两个语言版本的产品链接。

## 本地开发

使用 Node.js 24.24.0。在本仓库执行以下命令。

```sh
cd dsh-git-graph
npm ci
npm run dev
```

开发时访问终端提示地址下的 `/dsh-git-graph/` 或 `/zh/dsh-git-graph/`。预览完整发布包时，在同一目录运行以下命令。

```sh
npm run typecheck
npm run build
npm run preview
```

## 更新官网

- 官网有中英文各 13 页。新增专题时请同步修改两种语言的 Markdown、`Layout.vue` 目录、`finish.mjs` 页面列表和 `pages/public/llms.txt`。构建会校验两种语言的页面、元数据、版本来源和站点地图。
- 页面头部的 `updated` 记录实际修改日期。指南的 `version` 指向核对过的 Git Graph 发布标签。自动同步 npm 不会改写指南的核对版本。

- 中英文内容位于 `dsh-git-graph/pages/`，首页和交互组件位于 `dsh-git-graph/.vitepress/theme/`。修改后推送到本站 `main` 即可部署。
- GitHub Actions 在推送、手动运行和每天北京时间 10:17 定时触发。`sync.mjs` 只读 npm 公开的插件版本信息，更新本次构建中的版本号。工作流不会回写代码。若 DSH 或 Node.js 要求改变，先核对安装指南、统一安装命令和 `.vitepress/release.json`，再重新部署。更新日志和演示素材由人工维护。
- 工作流只部署 `.vitepress/dist/`。本站不依赖插件工作目录，无需插件仓库写权限或 npm 发布凭据。网站构建失败时保留上次部署。
- 静态站使用 Vue 3 和锁定的 VitePress 2.0.0-alpha.21。升级构建工具后请复查中英文路由、分享信息和静态页面。

## 素材

首页提交记录是模拟数据。演示 GIF 和功能截图取自 [Git Graph 1.0.0](https://github.com/WhitePlusMS/dsh-git-graph/tree/v1.0.0/docs/screenshots/1.0.0)。图标、演示素材及字体许可见 `dsh-git-graph/pages/public/`。分享图取自本站首页。

更新中英文演示时，保留指南使用的 GIF。在各自的 `pages/public/media/{en,zh}/` 目录为首页生成同名 MP4 和静态 WebP。以下命令以提交演示为例，文件名换成 `compare-review` 即可处理审阅演示。部署时直接使用这些文件，无需安装 FFmpeg。

```sh
ffmpeg -i commit-diff.gif -an -vf "fps=25,format=yuv420p" -c:v libx264 -preset slow -tune animation -crf 16 -movflags +faststart commit-diff.mp4
ffmpeg -i commit-diff.gif -frames:v 1 -c:v libwebp -lossless 1 -compression_level 6 commit-diff.webp
```
