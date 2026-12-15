---
title: "How to review AI code changes in DSH"
description: "Review AI edits in DeepSeek Harness Web. Pick the right Git baseline, check untracked files and resume a file-by-file review across multiple commits."
updated: "2026-12-15"
version: "1.2.1"
---

Start with the last commit before the task. If the edits are still on disk, compare that commit with the working tree. If the agent made several commits, compare the baseline with the final commit. Git Graph shows differences between snapshots. It cannot tell who wrote each line.

## Which comparison covers the task?

| Question | Where to look in Git Graph |
| --- | --- |
| What is still uncommitted? | Open **Uncommitted changes** and check staged, unstaged and untracked files |
| What changed on disk since a known commit? | Right-click the baseline and select **Compare with current working tree** |
| What did a single commit change? | Open its row and select a changed file |
| What did several commits change together? | Select the baseline, then Ctrl-click the final commit or Cmd-click on macOS |

If you had local edits before the task, check your original file list. Look separately for new files under **Untracked**. In a multi-project workspace, [check the repository path](../repositories/) first.

## Example: why did a time format fix touch three files?

Suppose you asked an agent to change `9:05` to `09:05`. Commit A is the starting point, B changes the formatter and C adds a test. Opening C alone misses the implementation. Compare A → C and follow the change through the files.

1. In `format.ts`, inspect the padding logic. Check what it returns for midnight, a single-digit hour and noon.
2. If `clock.ts` changed, open **Full source** and check whether the edit also changed the time zone or clock source.
3. If `example.txt` changed, decide whether it shows the new output or contains unrelated formatting. Mark it unreviewed if you need a second look.

<video controls playsinline preload="none" aria-label="Git Graph walkthrough" poster="/media/en/compare-review.webp" src="/media/en/compare-review.mp4" style="width:100%;border-radius:12px"></video>

## How do I resume later?

Click **Start review** in a commit or a two-commit comparison. Opening a file marks it reviewed. This tracks which files you have seen. Right-click a filename to mark it unreviewed.

Leave the review unfinished and reopen A → C in the same browser and repository. Opening the last pending file or selecting **End review** clears progress. Run the relevant project tests before merging.

[How comparisons work](../diff-review/) · [Check the merge direction](../branches/) · [What the model can do](../permissions/)
