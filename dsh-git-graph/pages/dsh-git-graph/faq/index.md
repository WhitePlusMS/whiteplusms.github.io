---
title: Common questions
description: Troubleshoot Git Graph installation, permissions, remotes, stash and archive limits.
---

## Do I need a model API key?

No. The sidebar uses Git on the Host directly. The model tool `git_graph` reads history, refs and status only. User actions such as merge, checkout and push can modify the repository.

## Why is a new remote commit missing?

Refresh only rereads local state. Fetch from the toolbar to retrieve remote updates. [Branch operations](../branches/)

## Why is Pop Stash missing?

With reftable ref storage you can apply a stash or copy its name or hash. Use Git directly to pop or drop the entry or create a branch from it.

## How big can a tag archive be?

Right-click a tag to download a ZIP or TAR archive. Each archive is limited to 8 MiB, with up to two generated at once per Host service.

## Where is the plugin?

Check that the Web profile matches the installation profile. If you see `cannot resolve profile bundle` after moving a local package, stop the profile, [reinstall](../install/) and restart.
