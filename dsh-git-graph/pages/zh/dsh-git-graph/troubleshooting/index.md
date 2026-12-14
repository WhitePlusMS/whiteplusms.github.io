---
title: "DSH 找不到 Git Graph 怎么办？"
description: "排查 DeepSeek Harness Web 中 Git Graph 安装失败、侧栏没有入口、版本不匹配、工作区无仓库和 cannot resolve profile bundle。"
updated: "2026-12-14"
version: "1.0.4"
---

先在运行 DSH Web 的那台主机上确认插件装进了 `web` 配置。安装时使用完整包名 `@whiteplusms/dsh-git-graph`，打开侧栏时找短名 `dsh-git-graph`。两处名称不同是正常的。

## 先检查哪几项？

| 在主机终端执行 | 核对内容 |
| --- | --- |
| `dsh --version` | 确定 DSH 版本 |
| `node --version` | 对照插件的运行要求 |
| `git --version` 和 `pnpm --version` | 确认主机能找到 Git 和 pnpm |
| `dsh plugin --profile web list @whiteplusms/dsh-git-graph` | 查看 Web 配置内的安装结果和版本 |

如果前两项与[版本对照表](../install/)不符，先解决兼容问题。DSH 0.3.0-rc.1 可使用 Git Graph 1.0.4。0.2 系列从 0.2.2-rc.1 起请固定使用 1.0.2。更早版本不在这两组支持范围内。

## 已安装，侧栏里还是没有插件？

1. 确认启动 Web 的主机和刚才查询的主机相同。浏览器和 DSH 服务可能在两台机器上。
2. 如果安装时 Web 已经运行，停止对应服务，再运行 `dsh web`。
3. 选择工作区，打开右侧栏的起始页，找到 **dsh-git-graph**。

## 出现 `cannot resolve profile bundle` 怎么办？

如果移动过本地安装目录，先停止 Web 配置。在同一配置里用[对应的 npm 包或兼容的发布包](../install/)重新安装，再启动 DSH Web。重新运行上面的查询命令确认版本。

## 图谱能打开却没有仓库？

在工作区里选 Git 工作树，或从仓库选择器扫描工作区。嵌套仓库可手动添加，子模块需要先初始化。[按路径选择仓库](../repositories/)

问题仍能复现时，[提交问题](https://github.com/WhitePlusMS/dsh-git-graph/issues)并附上版本、安装来源、操作步骤及脱敏后的报错。请删去令牌、私有仓库地址和本地用户名。
