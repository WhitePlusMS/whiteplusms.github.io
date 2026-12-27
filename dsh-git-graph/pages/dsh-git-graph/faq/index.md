---
title: "Git Graph for DSH Web FAQ"
description: "Answers about Git Graph installation, API keys, remote changes, file review progress, stashes, tag downloads and archive limits in DSH Web."
updated: "2026-12-27"
version: "1.2.2"
---

Git Graph uses Git on the DSH Host. You can inspect history without a model API key. If setup fails, check the DSH version, Web profile and package name on that host before looking at workspace settings.

## Do DSH 0.2, 0.3 and 0.4.0-rc.1 need separate packages?

No. Git Graph 1.2.2 supports all published dsh 0.2 and 0.3 releases, plus 0.4.0 rc1 in one package. Check the [DSH and Node.js requirements](../install/) before installing.

## Why does the sidebar omit @whiteplusms?

npm uses `@whiteplusms/dsh-git-graph`. The sidebar shows `dsh-git-graph`. If that entry is missing, [check the Web profile](../troubleshooting/).

## Can the model push changes through Git Graph?

The `git_graph` model tool can only query Git. A user can check out, merge and push from the sidebar. Other tools have their own permissions. [Check the action table](../permissions/).

## Why is a new remote commit missing after a refresh?

Refresh rereads local state. Fetch from the toolbar to update remote refs. To integrate the changes, [pull into your current branch](../branches/).

## Why are filenames bold again?

Bold means pending. Reopen an unfinished review in the same browser, repository and comparison direction. Reading every file or ending the review clears progress. [Walk through an example](../ai-code-review/).

## How do I include new files, and why is Pop Stash missing?

Right-click **Uncommitted changes**, save a stash and select **Include Untracked**. Apply it to keep the original entry. With `reftable` ref storage, the sidebar supports applying a stash and copying its name or hash. Use Git directly to pop or drop it or create a branch from it.

## Can I download the source at a tag?

Right-click the tag to create a ZIP or TAR archive. Each archive is limited to 8 MiB, with up to two generated concurrently per Host service. For an installable plugin, use the [release package](../install/).
