---
title: "Install Git Graph"
description: "Pick the right Git Graph package for DSH Web and verify the sidebar installation."
install: true
---

## Check your DSH version

Run `dsh --version` on the DSH Host. Use the matching option above to copy the installation command. You need Git, Node.js and pnpm on that machine. The package name includes `@whiteplusms/`. The unscoped package is a different project.

## Start the sidebar

1. Stop the Web profile if it is running. Run the copied command in a terminal.
2. Run `dsh web`. Choose a workspace that contains a Git repository.
3. Open the right sidebar and select **dsh-git-graph**. [Read your first commit](../git-history/).

## Verify or update

Run `dsh plugin --profile web list @whiteplusms/dsh-git-graph` to check the installed version. To update, stop the profile, repeat the install and restart. Keep the 1.0.2 pin on compatible DSH 0.2 installations.

For DSH 0.3.0-rc.1 you can also [download the latest release archive](https://github.com/WhitePlusMS/dsh-git-graph/releases/latest/download/dsh-git-graph.tgz) and install it using `dsh plugin --profile web add ./dsh-git-graph.tgz`.

To uninstall, stop the profile and run `dsh plugin --profile web remove @whiteplusms/dsh-git-graph`.
