---
title: "Branch operations"
description: "Check out a branch, merge into main or cherry-pick a fix in DSH."
---

## Merge into main

Suppose you need the changes from `time-labels` on `main`. Check your uncommitted changes first. Double-click the local `main` label to check it out. Right-click `time-labels` and select **Merge into current branch…**. Check the destination before confirming. A fast-forward moves the branch directly, even with **No Commit** selected.

![Merging time-labels into main](/media/en/merge-direction.png)

## Take just one fix

Right-click the commit and choose cherry-pick. If conflicts occur, resolve and stage the files with Git, then refresh. The available actions depend on Git’s in-progress operation.

## Fetch, pull and push

Fetch from the toolbar to update remote refs. Right-click a remote-tracking branch to pull into the current branch. To push, right-click the local branch and verify the destination remote.
