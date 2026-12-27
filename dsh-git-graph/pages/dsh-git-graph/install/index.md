---
title: "Install Git Graph in DSH Web"
updated: "2026-12-27"
version: "1.2.2"
description: "Install @whiteplusms/dsh-git-graph in DeepSeek Harness Web. Check DSH and Node.js requirements, copy the install or update command and verify the sidebar."
install: true
---

Git Graph `1.2.2` uses one package for all supported versions. Coverage is based on npm releases and the plugin’s dependency ranges as of December 27, 2026.

| DSH series | Supported versions | Passed Chrome baseline checks |
| --- | --- | --- |
| 0.2 | All 23 releases starting at `0.2.0-rc.1` | `0.2.2-rc.5` |
| 0.3 | All 6 releases, including alpha.1 and RC1–RC5 | `0.3.0-rc.5` |
| 0.4 | `0.4.0-rc.1` with multi-directory workspaces | `0.4.0-rc.1` |

The minimum version is `0.2.0-rc.1`. DSH 0.1 and `0.4.0-alpha.1` through `0.4.0-alpha.3` are unsupported.

Check your environment with `dsh --version` and `node --version`.

Use Node.js 24.9.0 or later and meet the requirements of your DSH release. DSH 0.4.0-rc.1 requires `^24.22.3 || >=26.13.1`.

## Which package should I use?

Use [@whiteplusms/dsh-git-graph](https://www.npmjs.com/package/@whiteplusms/dsh-git-graph) on the DSH Host with Git and pnpm installed. Keep the `@whiteplusms/` prefix. The unscoped package belongs to a different project.

## First install

1. Stop the Web profile if it is running. Select **Install** above and run the copied command in a terminal.
2. Run `dsh web`. Choose a workspace that contains a Git repository.
3. Open the right sidebar and select **dsh-git-graph**. [Read your first commit](../git-history/).

## Update Git Graph

Stop DSH Web. Select **Update** above and run `dsh plugin --profile web add @whiteplusms/dsh-git-graph@latest`.

This command updates Git Graph from npm. If you installed a local archive, it switches the installation to npm.

## Verify and restart

Run `dsh plugin --profile web list @whiteplusms/dsh-git-graph` to check the version, then run `dsh web`.

If pnpm delays a new release, [download the latest release archive](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest/download/dsh-git-graph.tgz) and install it using `dsh plugin --profile web add ./dsh-git-graph.tgz`.

To uninstall, stop the profile and run `dsh plugin --profile web remove @whiteplusms/dsh-git-graph`.

## What if the sidebar entry is missing?

Check the installed version on the machine running Web. If the package is listed, restart Web and select a workspace. For `cannot resolve profile bundle`, [check the installation path and profile](../troubleshooting/).

[Check permissions](../permissions/) · [See release changes](../changelog/)
