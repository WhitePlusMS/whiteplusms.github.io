---
title: "How to read Git history in DSH Web"
description: "Find HEAD, filter a branch, search older commits and open historical versions of renamed files in the DeepSeek Harness Git Graph sidebar."
updated: "2026-12-14"
version: "1.0.4"
---

Open **dsh-git-graph** in the DSH Web sidebar. Choose a repository and select a branch in **Branches** to locate its tip. Click a row or a graph node to expand a commit, then choose a changed file to see the patch.

![Opening a time-labels commit and inspecting the changed lines of format.ts](/media/en/commit-diff.gif)

## Will filtering a branch change my files?

Filtering changes the view. Press **H** to locate HEAD, your current checkout. Double-clicking a local branch label checks it out. See [branch operations](../branches/) before switching.

## How do I find the function I changed last week?

1. Press **Ctrl+F** or **Cmd+F** on macOS to search loaded commits. Load older history if needed. A full commit hash can take you directly to the revision.
2. Expand **Commit reachability** to check how the commit relates to HEAD, branches, tags and stashes.
3. Open the file diff and choose **Full source**. Switch between available old and new versions. After a rename, each side follows its own historical path.

For work spread across several commits, [compare the endpoints](../diff-review/). If the branch names look unfamiliar, [verify the repository path](../repositories/).
