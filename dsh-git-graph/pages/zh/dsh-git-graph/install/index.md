---
title: "在 DSH Web 安装 Git Graph"
updated: "2026-12-16"
version: "1.2.1"
description: "在 DeepSeek Harness Web 中安装 @whiteplusms/dsh-git-graph。分别复制安装或更新命令，打开侧栏并验证、更新或卸载插件。"
install: true
---

Git Graph 1.2.1 同时支持 DSH 0.2 和 0.3 系列，最低版本为 0.2.0-rc.1。请运行 `dsh --version` 和 `node --version` 检查环境。

插件要求 Node.js 24.9.0 或更高版本，同时需满足所用 DSH 的要求。DSH 0.2.3-alpha.2 至 0.3.0-rc.1 要求 `^24.22.3 || >=26.13.1`。

## 应该安装哪个包？

请在装有 Git 和 pnpm 的 DSH 主机上安装 [@whiteplusms/dsh-git-graph](https://www.npmjs.com/package/@whiteplusms/dsh-git-graph)。请保留包名中的 `@whiteplusms/`，无作用域同名包属于另一个项目。

## 首次安装

1. 如果 Web 配置正在运行，请先停止它。在上方选择 **安装**，复制命令并在终端执行。
2. 运行 `dsh web`，选择包含 Git 仓库的工作区。
3. 在右侧栏起始页选择 **dsh-git-graph**，即可[查看提交历史](../git-history/)。

## 更新 npm 安装的插件

停止 DSH Web，在上方选择 **更新**，复制并执行更新命令。

如果之前从本地压缩包安装，普通更新可能继续使用旧文件。要切换到 npm，请改用 `dsh plugin --profile web add @whiteplusms/dsh-git-graph@latest`。

## 验证与重启

运行 `dsh plugin --profile web list @whiteplusms/dsh-git-graph` 检查版本，再运行 `dsh web`。

pnpm 可能暂缓安装刚发布的版本。如需立即使用，可以[下载最新正式包](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest/download/dsh-git-graph.tgz)，在下载目录执行 `dsh plugin --profile web add ./dsh-git-graph.tgz`。

卸载时，停止 Web 配置后运行 `dsh plugin --profile web remove @whiteplusms/dsh-git-graph`。

## 安装后没有入口怎么办？

在启动 Web 的同一台主机上查询安装结果。如果列表里有对应版本，先重启 Web 并选择工作区。若看到 `cannot resolve profile bundle`，请按照[安装排错指南](../troubleshooting/)检查安装位置和配置。

[核对侧栏与模型权限](../permissions/) · [查看版本变化](../changelog/)
