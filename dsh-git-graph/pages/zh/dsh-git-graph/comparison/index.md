---
title: 从 VS Code 到 DSH
description: 熟悉 VS Code Git Graph 的用户如何在 DSH 找到对应功能。
---

如果你习惯用 VS Code 的 [Git Graph](https://github.com/mhutchie/vscode-git-graph)，可以按任务在 DSH 里找到对应入口。WhitePlusMS 的插件独立运行于 DeepSeek Harness Web。

| 任务 | DSH Git Graph 入口 |
| --- | --- |
| 打开图谱 | 选择工作区，打开右侧栏的 dsh-git-graph |
| 查看历史 | 单击分支筛选，点击提交展开详情 |
| 检出分支 | 双击本地分支标签 |
| 比较提交 | 单击基准，按住 Ctrl 或 Cmd 点击目标 |
| 合并 | 先检出接收分支，再右键来源分支 |

## 运行环境区别

Git 在 DSH Host 上执行。仓库路径、远端认证和 Git 配置取自主机。VS Code 的扩展设置不会自动迁移到 DSH。查看[安装说明](../install/)。
