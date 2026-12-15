---
title: "Moving from VS Code Git Graph to DSH"
description: "Find the DeepSeek Harness Web equivalents for common VS Code Git Graph tasks, including branch filtering, checkout, comparisons and merging."
updated: "2026-12-15"
version: "1.2.1"
---

For a Git graph beside your DeepSeek Harness conversation, install WhitePlusMS’s `@whiteplusms/dsh-git-graph`. It runs in the DSH Web sidebar. The [Git Graph extension for VS Code](https://github.com/mhutchie/vscode-git-graph) and this DSH plugin are independently maintained and installed.

## Where are the familiar Git actions in DSH?

| Task | In DSH Web |
| --- | --- |
| Open the graph | Choose a workspace and select **dsh-git-graph** in the right sidebar |
| Inspect a different branch | Filter by branch, then click a commit for details |
| Switch the working branch | Double-click a local branch label |
| Compare commits | Click the base and Ctrl-click or Cmd-click the target |
| Merge a feature | Check out the receiving branch and right-click the source |
| Commit or amend | Stage files in Uncommitted Changes, then commit or amend the last commit |
| Change projects | Click the repository name and select by relative path |

## Why do the branches look different?

[VS Code Source Control](https://code.visualstudio.com/docs/sourcecontrol/overview) and DSH may be working in different worktrees. Compare the host, repository path, branch and HEAD first. If only the remote-tracking refs are behind, fetch updates in DSH.

Git configuration and remote credentials come from the DSH Host. VS Code extension settings do not transfer automatically. When DSH runs on a separate machine, check Git access there.

[Install in DSH](../install/) · [Compare DSH Git plugins](../git-plugins/) · [Work with multiple repositories](../repositories/)
