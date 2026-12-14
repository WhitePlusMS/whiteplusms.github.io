---
title: "Install Git Graph in DSH Web"
updated: "2026-12-14"
version: "1.0.4"
description: "Install @whiteplusms/dsh-git-graph in DeepSeek Harness Web. Compare DSH and Node.js requirements, copy the matching command and verify the sidebar."
install: true
---

## Which package should I use?

Use [@whiteplusms/dsh-git-graph](https://www.npmjs.com/package/@whiteplusms/dsh-git-graph) on the DSH Host with Git and pnpm installed. Keep the `@whiteplusms/` prefix. The unscoped package belongs to a different project.

## Start the sidebar

1. Stop the Web profile if it is running. Run the copied command in a terminal.
2. Run `dsh web`. Choose a workspace that contains a Git repository.
3. Open the right sidebar and select **dsh-git-graph**. [Read your first commit](../git-history/).

## Verify or update

Run `dsh plugin --profile web list @whiteplusms/dsh-git-graph` to check the installed version. To update, stop the profile, repeat the matching installation command and restart.

For DSH 0.3.0-rc.1 you can also [download the latest release archive](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest/download/dsh-git-graph.tgz) and install it using `dsh plugin --profile web add ./dsh-git-graph.tgz`.

To uninstall, stop the profile and run `dsh plugin --profile web remove @whiteplusms/dsh-git-graph`.

## What if the sidebar entry is missing?

Check the installed version on the machine running Web. If the package is listed, restart Web and select a workspace. For `cannot resolve profile bundle`, [check the installation path and profile](../troubleshooting/).

[Check permissions](../permissions/) · [See release changes](../changelog/)
