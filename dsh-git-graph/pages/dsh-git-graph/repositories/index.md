---
title: "Multiple repositories"
description: "Switch between Git worktrees and initialized submodules inside DSH Web."
---

## Distinguish identical names

Click the repository name in the toolbar. Set **Scan depth** and select **Scan repositories**. Choose by path when both `api/atlas` and `web/atlas` are named atlas. Check the active repository before running a Git action.

![Choosing between two atlas repositories by path](/media/en/repositories.png)

## Add a nested project

The scan stops at a worktree root. Add an independent nested repository by its workspace-relative root path. An uninitialized submodule stays disabled until you initialize it and refresh.
