---
title: "Switch repositories and submodules in DSH"
description: "Find Git worktrees in a DeepSeek Harness workspace, distinguish identical names by path, add nested projects and restore hidden repositories."
updated: "2026-12-15"
version: "1.2.1"
---

Click the repository name in the Git Graph toolbar. Set **Scan depth**, select **Scan repositories** and choose a path. The graph, file list and subsequent Git actions now target the selected repository.

## What if both projects are named atlas?

Look for `apps/api/atlas` and `apps/web/atlas`. To review frontend work, choose `apps/web/atlas`, then check the branch and most recent commit. Both projects can have a branch named `main` with different histories.

![The repository picker distinguishes apps/api/atlas from apps/web/atlas](/media/en/repositories.png)

## Why is a project missing?

| Situation | Next step |
| --- | --- |
| A project sits deeper in the directory tree | Increase the scan depth and scan again |
| An independent repository sits inside a worktree | Scanning stops at worktree roots. Add the repository by its root path relative to the workspace |
| A submodule is disabled | Initialize it with Git and refresh |
| A repository was removed from the list | Add its path again or restore the main repository |

Removing an entry hides it in the picker. Scanning again preserves that choice.

[Inspect this repository’s history](../git-history/) · [Check the target of a Git action](../permissions/)
