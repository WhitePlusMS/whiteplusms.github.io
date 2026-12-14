---
title: "安装 Git Graph"
description: "按 DSH 和 Node.js 版本选择安装命令，验证、更新或卸载插件。"
install: true
---

## 核对版本

在 DSH Host 上运行 `dsh --version`，按结果在上方切换版本，复制命令。主机上需要安装 Git、Node.js 和 pnpm。请保留包名中的 `@whiteplusms/`，无作用域同名包属于另一个项目。

## 打开插件

1. 如果 Web 配置正在运行，请先停止它。打开终端执行复制的命令。
2. 运行 `dsh web`，选择包含 Git 仓库的工作区。
3. 在右侧栏起始页选择 **dsh-git-graph**，即可[查看提交历史](../git-history/)。

## 检查版本与更新

运行 `dsh plugin --profile web list @whiteplusms/dsh-git-graph` 检查安装结果。升级时，先停止 Web 配置，再执行安装命令并重启。使用兼容的 DSH 0.2 系列时请继续固定插件 1.0.2。

DSH 0.3.0-rc.1 也可以[下载最新正式包](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest/download/dsh-git-graph.tgz)，在下载目录执行 `dsh plugin --profile web add ./dsh-git-graph.tgz`。

卸载时，停止 Web 配置后运行 `dsh plugin --profile web remove @whiteplusms/dsh-git-graph`。
