---
title: "Switch repositories and submodules in DSH"
description: "Find Git worktrees in a DeepSeek Harness workspace, distinguish identical names by path, add nested projects and restore hidden repositories."
updated: "2026-12-27"
version: "1.2.2"
---

Click the repository name in the Git Graph toolbar. Set **Scan depth**, select **Scan repositories** and choose a path. The graph, file list and subsequent Git actions now target the selected repository.

## Switch between directories in DSH 0.4

Edit the workspace in DSH and add a folder, for example a frontend project alongside your backend. Save, then select **Scan repositories** in Git Graph. Extra repositories show their full paths. Manage additional folders in DSH. Manual paths in Git Graph remain relative to the session directory.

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
