---
title: From VS Code to DSH
description: A quick guide for VS Code Git Graph users moving to DeepSeek Harness.
---

If you use [Git Graph for VS Code](https://github.com/mhutchie/vscode-git-graph), these familiar tasks have their own entry points in the independent WhitePlusMS plugin for DSH Web.

| Task | In DSH Git Graph |
| --- | --- |
| Open the graph | Choose a workspace, then dsh-git-graph in the right sidebar |
| Inspect history | Filter by branch and click a commit |
| Check out a branch | Double-click its local label |
| Compare commits | Click the base, then Ctrl-click or Cmd-click the target |
| Merge | Check out the receiving branch, then right-click the source |

## Where Git runs

The DSH Host supplies repository paths, remote credentials and Git configuration. VS Code extension settings do not transfer automatically. [Install the DSH plugin](../install/)
