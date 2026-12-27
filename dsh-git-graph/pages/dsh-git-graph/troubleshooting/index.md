---
title: "Why is Git Graph missing from DSH Web?"
description: "Troubleshoot Git Graph installation, a missing sidebar entry, version mismatches, an empty repository picker and cannot resolve profile bundle in DSH Web."
updated: "2026-12-15"
version: "1.2.2"
---

Check the `web` profile on the machine running DSH Web. Install the scoped package `@whiteplusms/dsh-git-graph` and look for the shorter name `dsh-git-graph` in the sidebar. The two names serve different purposes.

## What should I check first?

| Run on the DSH Host | What to check |
| --- | --- |
| `dsh --version` | The installed DSH release |
| `node --version` | The Node.js runtime available to the plugin |
| `git --version` and `pnpm --version` | Whether the Host can find both tools |
| `dsh plugin --profile web list @whiteplusms/dsh-git-graph` | The installed package and version in the Web profile |

Check the [installation requirements](../install/). Git Graph 1.0.3 and 1.0.4 require DSH 0.3.0-rc.1. Check the installed version if DSH reports a mismatch. If pnpm delays a new release, install the [GitHub release archive](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest/download/dsh-git-graph.tgz) instead. DSH 0.4 RC1 requires Git Graph 1.2.2 or later.

## What if DSH itself fails to start?

Run `dsh plugin --profile web list` first. If DSH 0.2.3-alpha.1 reports a missing Cordis export named `EntryValidationError` before installation, update DSH to a tested version such as 0.2.3-alpha.2 or 0.3.0-rc.1. Once the command lists plugins successfully, run the [install command](../install/).

With some Cordis versions, DSH 0.2.2-alpha.2 can report `agent-preset/invalid` during session creation even without Git Graph. Update to 0.2.2-alpha.3 or a later release candidate and confirm DSH can open a workspace.

## Installed but missing from the sidebar?

1. Check that you ran the commands on the host serving DSH Web. Your browser may be on another machine.
2. If Web was running during installation, stop that profile and restart it with `dsh web`.
3. Choose a workspace. Open the start page in the right sidebar and select **dsh-git-graph**.

## What does `cannot resolve profile bundle` mean?

If the error followed a move of the local installation directory, stop the Web profile. Reinstall the [matching npm package or compatible release archive](../install/) in that profile and restart Web. Run the list command again to confirm the installed version.

## Does the graph open with no repository?

Choose a Git worktree or scan the workspace in the repository picker. Add nested repositories by path and initialize submodules before selecting them. [Find a repository](../repositories/)

If the problem persists, [report it on GitHub](https://github.com/WhitePlusMS/dsh-git-graph/issues) with versions, installation source, steps and a redacted error. Remove tokens, private repository URLs and local usernames.
