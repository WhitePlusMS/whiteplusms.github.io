---
title: "DSH 有类似 VS Code Git Graph 的插件吗？"
description: "从 VS Code 转到 DeepSeek Harness Web，了解 Git Graph 的安装入口、分支图、提交比较、检出方式和远程主机上的 Git 配置。"
updated: "2026-12-15"
version: "1.2.1"
---

有。在 DeepSeek Harness Web 里安装 WhitePlusMS 的 `@whiteplusms/dsh-git-graph`，即可在对话旁查看分支图、比较文件和执行 Git 操作。[VS Code 的 Git Graph 扩展](https://github.com/mhutchie/vscode-git-graph)和这款 DSH 插件由不同项目维护，分别安装。

## 我在 VS Code 里常用的操作，在 DSH 里怎么做？

| 任务 | DSH Web 入口 |
| --- | --- |
| 打开图谱 | 选择工作区，打开右侧栏，选 **dsh-git-graph** |
| 看另一分支的历史 | 单击分支筛选项，再点击提交查看详情 |
| 切换当前工作分支 | 双击图上的本地分支标签 |
| 查看两次提交的变化 | 单击基准，按住 Ctrl 或 Cmd 点击目标 |
| 合并功能分支 | 先检出接收分支，再右键来源分支 |
| 提交或修改上次提交 | 在未提交变更中暂存文件，再选择提交或修改上次提交 |
| 在多个项目间切换 | 点击工具栏的仓库名，按相对路径选择 |

## 为什么两边看到的分支不一样？

[VS Code 源代码管理](https://code.visualstudio.com/docs/sourcecontrol/overview)和 DSH 可能打开了不同的工作树。先核对主机、仓库路径、当前分支和 HEAD。若只是远端跟踪分支落后，在 DSH 中执行获取再查看。

DSH 使用主机的 Git 配置和远端认证。VS Code 扩展设置不会自动迁移。在另一台机器上启动 DSH 时，请重新确认 Git 能访问目标仓库。

[安装 DSH 插件](../install/) · [对比其他 DSH Git 插件](../git-plugins/) · [查看多仓库操作](../repositories/)
