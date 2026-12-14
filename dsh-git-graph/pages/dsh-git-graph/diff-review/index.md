---
title: "Compare two commits and resume a Git review"
description: "Compare Git commits or inspect working-tree changes in DeepSeek Harness Web. Read side-by-side diffs and resume a file review in the same direction."
updated: "2026-12-14"
version: "1.0.4"
---

Click the base commit, then **Ctrl**-click the target or **Cmd**-click on macOS. The range runs from base to target. You can also right-click the target and choose **Compare with selected commit**.

## Which diff answers my question?

- Open one commit to inspect the files touched by that change.
- Compare two endpoints to see the combined changes across a task.
- Right-click an older commit and choose **Compare with current working tree** to check what is on disk. Look under **Uncommitted changes** for untracked files as well.

Click a filename for a side-by-side or single-column diff. For context, **Full source** supports text files up to 1 MiB per version.

![After reading format.ts in a comparison, the remaining filenames are bold](/media/en/compare-review.gif)

## How do I keep review progress?

Choose **Start review** in a commit or a two-commit comparison. Bold names are pending. Opening a file or diff marks it reviewed. Right-click to mark it unreviewed again.

Reopen the same repository in the same browser and repeat the original comparison direction. Reversing it has separate progress. Opening the final pending file or selecting **End review** clears the current review.

[Review several AI commits](../ai-code-review/) · [Check which branch to merge](../branches/)
