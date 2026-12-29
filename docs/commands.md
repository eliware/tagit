# Command guide

Run commands from the root of the repository that you want to check. Install the required tools first. See the [requirements guide](requirements.md).

## Install tagit

Install the global command:

```text
npm install --global @eliware/tagit
```

Run tagit without a global install:

```text
npx --yes @eliware/tagit --help
```

The package provides `tagit`, `push`, and `upstream` commands. Run `push --help` to show push options. The `push` command runs the same action as `tagit push`.

Run `tagit <command>` for `notes`, `preflight`, `push`, `release`, and `release-wait`. Run `upstream` as its own command.

Read the [CLI reference](cli-reference.md) for help, version, option, error, and exit-code rules.

## Report changes

```text
tagit notes
```

This read-only command reports commits, changed files, and a short diff between the latest Git tag and the current commit. The file list and diff omit `package-lock.json`, coverage, `node_modules`, and Jest result files. Read the full diff before you write release notes. The command does not suggest a version or change files. It requires at least one Git tag. If Git exceeds the output limit, the report marks the diff as incomplete.

## Check release readiness

```text
tagit preflight
```

Run preflight from the target repository root on a clean `main` branch. It runs `npm test` and checks the passing CI test job for the exact current commit. It reports blockers and exits with an error when a required check fails.

The preflight JSON includes `checks.ci.test: true` when the CI test job passes.
eliware Test checks the workflow configuration. Publication checks require passing `validate` and `publish` jobs.

If GitHub has not listed a run for the commit, tagit checks the exact-commit and recent-run queries again every 10 seconds for 60 seconds.

The installed eliware Test package runs the repository convention checks. These checks include package data, required files, workflows, tests, lint, type checks, audit, packaging, and coverage when the active profile requires them. tagit checks the Git branch and worktree, then verifies GitHub Actions results for the current commit.

Preflight does not accept `--dry-run`. It does not change files, commits, tags, or registry data.

## Push existing commits

```text
tagit push [--dry-run]
```

This command pushes commits from the current branch to its configured remote. It does not stage files or create commits. After the push, it looks for CI runs on the current commit and reports links when it finds them. It does not wait for CI to pass.

Use `--dry-run` to skip the push and CI lookup. The command does not require the branch to be `main`.

## Run a release

```text
tagit release --version X.Y.Z [--dry-run]
```

Replace `X.Y.Z` with the exact three-part version in `package.json`. The command does not select a version. The version must match the package version.

The command runs preflight on the current commit. It then checks that `package.json` has the requested version. If both checks pass, tagit creates an empty release commit with the version and date. It adds the `vX.Y.Z` tag to that commit.

If the tag identifies the current commit, tagit uses the existing tag. The command accepts annotated tags.

tagit pushes `main` and the tag to `origin` in one atomic operation. The operation updates both refs or leaves both unchanged. After the push, it reports links for the `main` CI run and each applicable tag workflow when GitHub lists them. It does not wait for workflows to complete. Run `tagit release-wait` to check CI, applicable publication workflows, and registry visibility.

Use `--dry-run` to check that the requested version matches `package.json`. A release dry run skips preflight, the release commit, the tag, the push, and publication. A repository with a `.notag` file skips release actions.

## Check a release

```text
tagit release-wait
```

This command checks the highest reachable three-part semantic release tag. It skips prerelease tags, malformed tags, and tags with commits outside the current branch. Each version component must be at most the safe integer limit. Do not pass `--version`. tagit checks CI for the exact commit that the tag identifies. It checks npm or GHCR publication only when both the matching `eliware.apply` profile and its workflow file exist.

tagit orders eligible release tags by semantic version components. Commit dates do not determine which tag it selects.

The command accepts tags with or without one `v` prefix. It resolves annotated tags to their commits before it checks CI. If both forms exist for the selected version, they must identify the same commit.

If the exact-commit query returns no runs, tagit searches recent runs for the same workflow. It accepts only a run for the target commit on `main` or the release tag.

For npm, the profile is `npm-published` and the workflow is `.github/workflows/npm.yaml`. For GHCR, the profile is `ghcr-published` and the workflow is `.github/workflows/ghcr.yaml`. tagit checks a registry only when its profile and workflow file exist.

tagit polls for CI and applicable publication runs to pass. The CI workflow requires a passing `test` job. Each publication workflow requires passing `validate` and `publish` jobs. tagit reports links to the workflows and required jobs.

After the jobs pass, tagit checks registry visibility when publication applies. For private npm packages, tagit skips the public visibility check. It reports progress during each check. It exits with an error if required CI, publication, or registry verification fails or remains active after polling stops. When no publication profile and matching workflow apply, release-wait ends after tagged-commit CI passes.

tagit checks each workflow for 30 attempts maximum, with a 10-second interval. It uses the same limit for registry visibility checks.

## Merge from upstream

```text
upstream [--dry-run] [merge-message...]
```

This command fetches the configured `upstream` remote, merges its default branch, and pushes the merge to the current branch. It uses `upstream/HEAD` when Git defines it. If Git does not define `upstream/HEAD`, it uses `upstream/main`.

Pass a merge message after the options. If you omit the message, tagit uses the current UTC time in `YYYY-MM-DD HH:mm:ss` format. Use a maximum of 500 characters. Do not use control characters.

Use `--dry-run` to show the branch and message without fetch, merge, or push actions. This command requires an `upstream` remote.
