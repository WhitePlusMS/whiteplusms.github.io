---
title: "Create, switch and merge Git branches in DSH"
description: "Check out the receiving branch, merge a feature into main, cherry-pick a single fix and choose between fetch, pull and push in DeepSeek Harness Web."
updated: "2026-12-15"
version: "1.2.1"
---

Check out the branch that should receive the changes, then right-click the source branch. To merge `time-labels` into `main`, make sure `main` is checked out. Filtering the graph to show `main` leaves your checkout unchanged.

## How do I start a branch at an older commit?

Right-click the commit in [history](../git-history/), choose **Create Branch…** and enter a name. Check your current branch and double-click the new local label if you need to switch. Checking out the commit directly puts you in detached HEAD state.

## Which way does the merge go?

1. Check the active repository and local changes. [Stash your work](../faq/) if you need to set it aside.
2. Check out local `main`. Right-click `time-labels` and choose **Merge into current branch…**.
3. Verify the source and destination. **No Commit** lets you inspect a pending merge before committing. A fast-forward still moves the branch directly.

![The dialog shows time-labels as the source and main as the receiving branch](/media/en/merge-direction.png)

## What if I need one fix?

Right-click its commit and select **Cherry Pick…**. If conflicts occur, resolve the files in the worktree, stage the resolutions with Git and refresh the graph. Continue or abort if Git still records an operation in progress.

## When should I fetch, pull or push?

| Goal | Where to start |
| --- | --- |
| See recent remote updates | Fetch from all remotes in the toolbar |
| Integrate remote changes into the checked-out branch | Right-click the remote-tracking branch and pull |
| Publish local changes | Right-click the local branch, choose push and verify the destination remote |

[Review a comparison](../diff-review/) · [Local and remote effects](../permissions/)

## Stage, commit and collaborate

Choose **Commit** to inspect staged and unstaged changes separately. If a file appears in both lists, only the staged version is committed. Enter a message and commit. **Amend** rewrites the latest commit, so first check whether you have shared it.

The arrows show ahead and behind counts against the locally recorded upstream. Fetch before deciding whether to pull. Right-click a branch to prepare a pull or merge request, then finish on the hosting platform. Before deleting a local branch, check for commits outside HEAD.
