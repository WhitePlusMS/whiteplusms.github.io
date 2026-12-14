---
title: "安装 Git Graph"
description: "在 DeepSeek Harness Web 中安装 @whiteplusms/dsh-git-graph。对照 DSH 和 Node.js 版本复制安装命令，打开侧栏并验证、更新或卸载插件。"
install: true
---

## 应该安装哪个包？

请在装有 Git 和 pnpm 的 DSH 主机上安装 [@whiteplusms/dsh-git-graph](https://www.npmjs.com/package/@whiteplusms/dsh-git-graph)。请保留包名中的 `@whiteplusms/`，无作用域同名包属于另一个项目。

## 打开插件

1. 如果 Web 配置正在运行，请先停止它。打开终端执行复制的命令。
2. 运行 `dsh web`，选择包含 Git 仓库的工作区。
3. 在右侧栏起始页选择 **dsh-git-graph**，即可[查看提交历史](../git-history/)。

## 检查版本与更新

运行 `dsh plugin --profile web list @whiteplusms/dsh-git-graph` 检查安装结果。升级时，先停止 Web 配置，再执行对应的安装命令并重启。

DSH 0.3.0-rc.1 也可以[下载最新正式包](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest/download/dsh-git-graph.tgz)，在下载目录执行 `dsh plugin --profile web add ./dsh-git-graph.tgz`。

卸载时，停止 Web 配置后运行 `dsh plugin --profile web remove @whiteplusms/dsh-git-graph`。
