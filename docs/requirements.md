# Requirements

## Tools

Install Node.js 26 or later, npm, Git, and GitHub CLI (`gh`). tagit uses GitHub CLI to read GitHub Actions runs.

Run `gh auth login` to authenticate GitHub CLI. Run `gh auth status` to confirm access to the target repository.

Set the target repository's `origin` remote to its GitHub repository. Use `git remote -v` to check the remote names and URLs.

Install tagit with `npm install --global @eliware/tagit`. Run `tagit --help` to list commands. Use `npx --yes @eliware/tagit --help` when you do not want a global install.

## Target repository

Every target must include `package.json` and a `.github/workflows/ci.yaml` workflow. This includes workspaces, infrastructure, documentation, and applications that do not publish packages. A publication workflow is optional.

The active eliware Test profile can require other repository files and checks. Read `node_modules/@eliware/test/specs/conventions/` for the current rules and complete list of checks.

Run these commands from the target repository root to add the test package and test command:

```text
npm install --save-dev @eliware/test@latest
npm pkg set scripts.test=eliware-test
npm install
```

Set `scripts.test` to `eliware-test`. Add `@eliware/test` as a development dependency. Install the declared package in `node_modules`. Do not use a local link or junction. The installed version must satisfy the declared version range.

For the `@eliware/test` repository, do not add itself as a development dependency. Set `scripts.test` to `node bin/eliware-test.mjs`.

Preflight requires a clean worktree on the `main` branch. It runs the local `npm test` command and checks GitHub Actions for the exact current commit. The CI workflow and its test job must pass. eliware Test checks the workflow configuration.

If GitHub Actions has not listed a run, tagit checks again every 10 seconds for 60 seconds.

Run `npm test` before you run preflight to see local convention or test failures. Read the output and fix each blocker before you continue.

Run preflight after CI passes on the commit that you plan to release. If the commit changes, wait for CI on the new commit and run preflight again.

## Publication profiles

For scoped npm packages, keep the scope name valid and do not use `.` or `..` as the package name. A scoped package name may start with a period.

Publication is optional. tagit checks a registry only when the package profile and matching workflow both exist.

| Profile in `package.json` | Required workflow             | Release check                                                                                         |
| ------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| `npm-published`           | `.github/workflows/npm.yaml`  | Check the validation and publish jobs. For public packages, confirm the exact version appears in npm. |
| `ghcr-published`          | `.github/workflows/ghcr.yaml` | Check the validation and publish jobs. Confirm the exact image tag and digest in GHCR.                |

If a profile or its workflow does not exist, tagit skips that registry. A repository does not require a publication workflow. Name the validation job `validate` and the publishing job `publish` in each applicable workflow. Check the npm publish job for private packages when their profile and workflow apply. tagit skips public npm visibility checks for private packages. An npm-published public package requires a valid package name.

For GHCR publication, the active eliware Test conventions define the required workflow trigger, environment, and image push steps. Inspect those conventions when you add or change the workflow. tagit checks that the published image has the expected version tag and digest.

See the [command guide](commands.md) for release commands and their behavior.

## Supported systems

CI verification requires a passing test job for the exact commit. Verification accepts any runner type.

## Settings and data

No configuration file is required. tagit uses the shared logger's default `info` level. tagit runs as a command and exits after it completes. It stores no database or secret data.

The `upstream` command also requires an `upstream` Git remote. It uses `upstream/HEAD` when Git defines it. When Git does not define that reference, tagit uses `upstream/main`.

Keep credentials, `.env` files, and private data out of Git. tagit redacts recognized credentials from error output.
