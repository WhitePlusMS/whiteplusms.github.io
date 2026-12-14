---
title: "Why is Git Graph missing from DSH Web?"
description: "Troubleshoot Git Graph installation, a missing sidebar entry, version mismatches, an empty repository picker and cannot resolve profile bundle in DSH Web."
updated: "2026-12-14"
version: "1.0.4"
---

Check the `web` profile on the machine running DSH Web. Install the scoped package `@whiteplusms/dsh-git-graph` and look for the shorter name `dsh-git-graph` in the sidebar. The two names serve different purposes.

## What should I check first?

| Run on the DSH Host | What to check |
| --- | --- |
| `dsh --version` | The installed DSH release |
| `node --version` | The Node.js runtime available to the plugin |
| `git --version` and `pnpm --version` | Whether the Host can find both tools |
| `dsh plugin --profile web list @whiteplusms/dsh-git-graph` | The installed package and version in the Web profile |

Compare the first two results with the [compatibility table](../install/). Git Graph 1.0.4 supports DSH 0.3.0-rc.1. For DSH 0.2 releases starting with 0.2.2-rc.1, pin Git Graph 1.0.2. Earlier releases fall outside these ranges.

## Installed but missing from the sidebar?

1. Check that you ran the commands on the host serving DSH Web. Your browser may be on another machine.
2. If Web was running during installation, stop that profile and restart it with `dsh web`.
3. Choose a workspace. Open the start page in the right sidebar and select **dsh-git-graph**.

## What does `cannot resolve profile bundle` mean?

If the error followed a move of the local installation directory, stop the Web profile. Reinstall the [matching npm package or compatible release archive](../install/) in that profile and restart Web. Run the list command again to confirm the installed version.

## Does the graph open with no repository?

Choose a Git worktree or scan the workspace in the repository picker. Add nested repositories by path and initialize submodules before selecting them. [Find a repository](../repositories/)

If the problem persists, [report it on GitHub](https://github.com/WhitePlusMS/dsh-git-graph/issues) with versions, installation source, steps and a redacted error. Remove tokens, private repository URLs and local usernames.
