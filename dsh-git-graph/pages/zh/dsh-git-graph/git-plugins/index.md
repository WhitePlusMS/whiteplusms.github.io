---
title: "DeepSeek Harness 的 Git 插件怎么选？"
description: "按提交图、逐文件审查、提交与 amend、IDE 布局或独立工作树，比较四款 DSH Git 插件的使用场景和安装前注意事项。"
updated: "2026-12-15"
version: "1.2.1"
---

想在 DSH Web 对话旁边查看提交图、比较两次提交并接着上次的进度审阅文件，可以先试 WhitePlusMS 的 Git Graph。如果你更关心提交编辑、IDE 布局或隔离多个任务，下面三款插件也值得看。

## 四款插件各适合什么任务？

| 你经常做的事 | 对应项目与文档 |
| --- | --- |
| 追踪分支，跨仓库审阅改动，确认合并方向 | [WhitePlusMS / dsh-git-graph](https://github.com/WhitePlusMS/dsh-git-graph) 在侧栏提供提交图、文件审阅进度、分支操作、暂存、提交与修改上次提交 |
| 整理本地改动，创建提交或修改上一次提交 | [xbzbing / dsh-git-panel](https://github.com/xbzbing/dsh-git-panel) 把暂存、提交、amend 和差异查看放在常驻面板中 |
| 习惯 JetBrains 式的 Git 工具窗口 | [KannaKuron / dsh-ide-git](https://github.com/KannaKuron/dsh-ide-git) 提供分支树、提交详情和多仓概览，可选不同面板布局 |
| 希望 Agent 在单独的工作目录中改代码 | [wloops / dsh-git-worktree](https://github.com/wloops/dsh-git-worktree) 用 Git 工作树隔离任务，便于检查和保留改动 |

本页由 Git Graph 作者 WhitePlusMS 编写。比较依据是表中各项目的公开说明，未对其他插件做同环境实测。表中列出的是典型用途，功能可能重叠。

## 如何用自己的项目验证选择？

找一个熟悉的测试仓库，试一次你每天都会做的操作。比如给 AI 的三次提交做审查，先找到任务开始前的版本，再比较最后一次提交。关掉面板重开，看看是否能找回待审文件。

如果你的问题是两个 Agent 同时改一份代码，先考虑独立工作树。切换图谱里的仓库只会改变当前查看和操作的对象，不能自动隔离两个任务。

## 安装前看哪两项？

- 对照每个项目自己的 DSH 版本要求和安装包名。WhitePlusMS 的包名是 `@whiteplusms/dsh-git-graph`，侧栏显示短名 `dsh-git-graph`。
- 看清谁能写入仓库。Git Graph 侧栏可以合并和推送，给模型的 `git_graph` 工具只提供查询。

[核对安装版本](../install/) · [从 VS Code 迁移](../comparison/) · [逐文件审查 AI 改动](../ai-code-review/)
