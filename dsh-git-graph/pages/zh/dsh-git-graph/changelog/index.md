---
title: DSH Git Graph 更新日志
description: 查询各版 Git Graph 的功能变化、修复内容、DSH 兼容范围、正式安装包与校验值。
updated: "2026-12-27"
version: "1.2.2"
---

Git Graph 1.0.5 起，在支持范围内使用[同一条安装命令](../install/)。

[最新正式包及校验值](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest) · [npm 版本](https://www.npmjs.com/package/@whiteplusms/dsh-git-graph)

## 1.2.2 · 2026-12-27

支持 DSH 0.4 RC1 多目录工作区，保留对 0.2 和 0.3 全部已发布版本的支持（最低 `0.2.0-rc.1`）。通过[仓库切换器](../repositories/)选择独立目录，操作前重新核对仓库路径。

[查看 1.2.2 发布包](https://github.com/WhitePlusMS/dsh-git-graph/releases/tag/v1.2.2)

## 1.2.1 · 2026-12-15

修复提交、恢复文件和创建 PR 等弹窗背景透明的问题，避免图谱文字透过弹窗。

[查看 1.2.1 发布包](https://github.com/WhitePlusMS/dsh-git-graph/releases/tag/v1.2.1)

## 1.2.0 · 2026-12-14

重排工具栏、设置与提交详情，新增分支筛选预设、文件历史、逐行追溯、图片对比和上游计数。支持暂存、提交、修改上次提交、单文件恢复与撤销、本地分支删除和 PR/MR 创建入口。模型工具继续只读。

[查看 1.2.0 发布包](https://github.com/WhitePlusMS/dsh-git-graph/releases/tag/v1.2.0)

## 1.0.5 · 2026-12-14

恢复 DSH 0.2 兼容性，保留 DSH 0.3 支持。两者使用同一个安装包，无需切换插件版本。

## 1.0.4 · 2026-12-14

更新中英文入口、安装指南和术语表，说明侧栏写操作与模型只读权限的区别。

## 1.0.3 · 2026-12-14

适配 DSH 0.3.0-rc.1 与 Cordis 4.2，更新 Node.js 版本要求。[核对安装环境](../install/)

## 1.0.2 · 2026-12-08

修正 Stash 操作、同名分支和 Tag 推送、子模块差异显示及多标签页审阅进度。

[1.0.4 发布说明](https://github.com/WhitePlusMS/dsh-git-graph/releases/tag/v1.0.4) · [全部发布记录](https://github.com/WhitePlusMS/dsh-git-graph/releases)
