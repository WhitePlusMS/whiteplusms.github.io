---
title: "Can Git Graph change my repository?"
description: "Understand what the read-only git_graph model tool can query and which DSH Web sidebar actions change local files, branches or remote refs."
updated: "2026-12-15"
version: "1.2.1"
---

Browsing the graph, searching history and reading diffs leave your checkout in place. **You can change a repository by running checkout, merge or push in the sidebar.** The plugin exposes a separate read-only model tool, `git_graph`, which cannot commit, merge or push.

## Which actions change Git state?

| Action | Effect |
| --- | --- |
| Filter a branch, locate HEAD or view a diff | Changes the view and leaves your checkout and files in place |
| Open a pending file during review | Updates reading progress. It does not approve the code |
| Fetch from all remotes | Contacts remotes and updates local remote-tracking refs without merging into your branch |
| Check out, pull, merge or cherry-pick | Can change local branches, the index or working files and may require conflict resolution |
| Push a branch or tag | Updates the corresponding ref on the selected remote when successful |

For example, select `main` in the branch filter to read its history. Double-clicking its local label checks it out. Before a [merge](../branches/), confirm which branch receives the changes.

## What can the model read?

The `git_graph` tool can query commit history, refs, HEAD and working-tree status. Its read-only scope applies to this tool alone. Check the permissions of any terminal, file editor or other plugin available to your agent separately.

Viewing the graph requires no chat request or model API key. Remote Git operations still depend on the credentials and repository permissions available on the DSH Host.

## What should I check in a remote workspace?

Confirm the DSH Host and [repository path](../repositories/), then check the active branch and destination remote. To inspect code without integrating it, [review changes file by file](../ai-code-review/). The demo on this website uses sample data and cannot access your repositories.

## What do commit and restore actions change?

Staging and unstaging update the Git index. Commit creates a local commit and Amend rewrites the last one. Restoring a file overwrites its working path. Deleting a local branch leaves remote branches intact. Opening a PR or MR form does not push or submit it.
