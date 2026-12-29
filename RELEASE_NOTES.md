# Release Notes

## 27.0.0 — 2026-12-29

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 27.0.0.
- Remove Windows-only process support and tests. Keep local npm execution on Enterprise Linux.
- Remove the validation-only Dev deployment and preserve the NAS deployment commands.
- Use lowercase eliware project names in reader-facing documentation and release notes.
- Refactor workflow job parsing, release target checks, tag alias checks, and output truncation.

### Fixed

- Accept valid scoped npm package names with a package segment that starts with a period.
- Compare every numeric component when ordering release tags and reject repeated `v` prefixes.
- Reject release versions with components above the safe integer limit.
- Reject duplicate version options when callers use both `--version` and `-v`.
- Match `^0.0.0` only with the exact `0.0.0` version.
- Report malformed circular CI job data without a serialization error.
- Show push command help from the standalone `push` command and keep its version query read-only.

## 24.0.0 — 2026-12-21

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 24.0.0.
- Verify the named CI test job without requiring a fixed runner platform.
- Require passing `validate` and `publish` jobs for applicable publication workflows.

### Fixed

- Report CI success for the exact commit in preflight JSON.
- Limit exact-commit and recent-run searches to the CI workflow.
- Reject release tags with and without a `v` prefix when they identify different commits.
- Mark incomplete Git diff output in the notes report.
- Restore the public upstream module exports.

## 21.0.0 — 2026-12-19

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 21.0.0.

### Fixed

- Reject scoped npm package names that start with a period during release verification.

## 20.1.0 — 2026-12-17

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 20.1.0.

### Fixed

- Accept an annotated release tag when its commit matches the current commit.

## 19.2.0 — 2026-12-16

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 19.2.0.
- Limit the `glob` and `minimatch` overrides to `@eliware/test`.

### Fixed

- Verify the commit behind the selected release tag for annotated and unprefixed tags.

## 19.0.0 — 2026-12-12

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 19.0.0.
- Update the package description and keywords to clarify its release and verification features.
- Remove owner and operations handoff guidance from the README, user guides, and CLI help.

## 16.0.1 — 2026-12-02

### Changed

- Refactor CLI argument handling, CI platform policy, release polling, publication checks, upstream merges, and local test failure reporting.
- Clarify command help and guides for release versions, dry runs, current-branch pushes, and the standalone `upstream` executable.
- Exclude `package-lock.json`, coverage, `node_modules`, and Jest result files from the `tagit notes` file list and diff.

### Fixed

- Use recent workflow runs when GitHub CLI returns no result for an exact release commit.
- Abort a new incomplete upstream merge when a merge fails without unresolved files.
- Classify operating system matrix jobs from configured runner values.
- Reject invalid npm package names before publication verification.
- Prefer the `v`-prefixed tag when release tags have the same version.
- Stop release verification immediately when GitHub returns malformed JSON.

## 16.0.0 — 2026-12-02

### Changed

- Upgrade `@eliware/common` and `@eliware/test` to 16.0.0.
- Refactor CLI parsing, release checks, local test validation, workflow label handling, npm errors, and upstream merge planning.
- Document the exact-commit CI lookup fallback and streamline README development guidance.
- Add upstream merge-message limits to the main CLI help.

### Fixed

- Find CI runs for the exact commit when GitHub CLI's commit filter returns no results.
- Preserve embedded quotes in workflow job names when matching runner labels to GitHub jobs.

## 15.2.3 — 2026-11-28

### Changed

- Report links for the `main` CI run and each applicable tag workflow after the release push. Direct users to `tagit release-wait` for final checks.
- Update `@eliware/common` to 15.2.0.
- Recognize the `upstream` executables through the exported `isCli` helper.
- Refactor release-wait publication planning, runner-label selection, and npm result handling.

### Fixed

- Select the highest reachable stable release tag by numeric version components and verify that its commit remains reachable from `HEAD`.
- Truncate `tagit notes` output when Git reaches its diff buffer limit.

## 15.2.2 — 2026-11-27

### Changed

- Make `tagit release` exit after the atomic push. Run CI, publication, and registry checks with `tagit release-wait`.

## 15.2.1 — 2026-11-27

### Fixed

- Find release CI runs by commit and workflow without restricting the branch to the release tag.
- Accept validation runs for the exact release commit on `main` or the matching release tag.

## 15.2.0 — 2026-11-27

### Changed

- End `tagit release` after the exact-tag CI run starts and report its links. Keep publication and registry checks in `tagit release-wait`.
- Select the latest stable release from merged semantic version tags and verify CI for the exact release tag and commit.
- Check private npm packages and use personal GHCR packages when the organization endpoint returns 404.
- Add the NAS Knit target for package validation and update `@eliware/common` and `@eliware/test` dependencies.
- Expand setup, command, release, troubleshooting, CLI, and error output guidance.
- Refactor CLI, release validation, workflow parsing, registry checks, and upstream merge handling into focused modules.
- Use one default export for each implementation module. Remove coverage and module-size waiver options.

### Fixed

- Require applicable release CI runs to match the exact tag and commit, and require valid results for completed jobs.
- Validate upstream options and merge messages. Bound the `tagit notes` report output.
- Keep help and version queries read-only and show accurate command options and validation requirements.

## 15.0.1 — 2026-10-26

### Changed

- Accept `main` CI runs only for the exact commit behind a release tag. Keep publication runs tied to the release tag.
- Check CI and applicable publication runs at the same time after the release push. Report their links without waiting for those runs to pass.
- Check completed CI jobs before `tagit release` reports a completed run. Keep full CI, publication, and registry checks in `tagit release-wait`.
- Check personal GHCR packages when the organization package endpoint returns 404.
- Use eliware Test v15.0.1 and refresh the dependency lockfile.
- Expand setup, command, release, and troubleshooting guides. Align repository guidance with the v15 conventions.
- Split release checks, workflow parsing, registry handling, and CLI policies into focused modules.

### Fixed

- Describe that `push --dry-run` skips the push and CI lookup.
- Describe that `release --dry-run` checks version data and skips preflight, commit, tag, push, and publication.
- Require valid conclusions for completed CI runs and require each applicable publication workflow to have a passing publish job.
- Use CI workflow labels to classify CI jobs. Use workflow runner metadata when GitHub returns an empty labels array.
- Skip missing optional workflows when Git reports the missing path in standard output.
- Redact recognized credentials from GHCR error diagnostics.
- Return errors when upstream checks or conflict inspections fail.
- Show the `push --dry-run` syntax in CLI help.

## 15.0.0 — 2026-10-25

### Added

- Add release marker commits so CI checks the tagged release commit.
- Push the release commit and version tag to `main` in one atomic operation.
- Report links after CI and applicable publication workflows start.
- Check release CI and publication workflows with `tagit release-wait`.
- Support repositories without a publication workflow. Release-wait ends after tagged-commit CI passes.

### Changed

- Align repository conventions, GitHub Actions, Knit, package metadata, and specifications with eliware Test v13, v14, and v15.
- Use eliware Test v15 and `@eliware/common` v15 for package checks and shared utilities.
- Check npm or GHCR publication only when its package profile and matching workflow apply.
- Use `.github/workflows/npm.yaml` for npm publication checks.
- Require CI for the exact tagged commit and classify jobs from workflow runner labels.
- Keep Windows CI optional when the workflow has no Windows job.
- Show one status line for each release-wait check and a concise npm visibility error.
- Remove version suggestions from `tagit notes`.
- Split CLI, release, workflow, registry, and validation logic into focused modules.
- Expand and update end-user documentation and repository guidance.

### Fixed

- Return a nonzero exit code when release CI or publication fails.
- Clarify push and release dry-run behavior in global help.
- Keep release-start links separate from a workflow pass result.
- Retry transient release details errors and reject malformed run status data.
- Reject CI runs from `main` when release-wait checks a version tag.
- Set no runner label for job names with conflicting labels across workflow files.
- Preserve full Git history in CI for tag-based validation.
- Verify Windows npm command selection on every CI platform.
- Extend the local validation timeout to three minutes.

## 12.0.1 — 2026-10-12

### Changed

- Check CI and publication workflows by their declared publication profiles.
- Check numeric release tag triggers and required npm or GHCR workflow steps.
- Select CI results for the exact commit and classify jobs from runner labels.
- Exclude generated Jest results from version notes and limit diff excerpts.
- Split CLI, workflow, registry, preflight, and version checks into focused modules.

### Fixed

- Skip npm job and registry checks when the npm-published profile does not apply.
- Require npm setup, install, and publish commands in the required order.
- Require the exact npm version and a passing publication job for release checks.
- Resolve the exact release tag selected by Git and reject changed tag references.
- Check the package version before a release dry run.
- Recognize the tagit, push, and upstream command entrypoints.
- Support workflow job names that match object prototype properties.

## 12.0.0 — 2026-10-12

### Added

- Apply eliware Test v11 and v12 rules to package data, contributor rules, workflows, docs, and package contents.
- Check exact-commit CI before release actions. Require Ubuntu CI and each Windows job that exists.
- Keep Windows CI optional when the workflow has no Windows job.
- Check release CI and required registry publication for the exact commit and version.
- Add `tagit push` for existing commits and fixed-time CI lookup after push.
- Add `release` and `release-wait` commands for split owner and DevOps release work.
- Add package exports, package file rules, public publish data, cross-platform checks, and GitOps pin checks.
- Add explicit release waivers and a safe dry-run option.

### Changed

- Use eliware Test v12 for aggregate validation and the required Jest and Istanbul profile.
- Use `redactText` from `@eliware/common`. Remove the direct `@eliware/redact` dependency.
- Report release-wait progress before each CI and registry check. Report one line for each npm visibility check.
- Keep package publication in the GitHub workflow. Use npm Trusted Publishing and provenance.
- Use numeric SemVer tags and the required `.yaml` workflow paths.
- Keep GitOps checks read-only. Do not deploy applications or change deployment pins.
- Update CI and Knit workflows to v11 and v12 conventions.

### Fixed

- Return a nonzero exit code when release CI or publication fails.
- Support Windows npm command shims with shell-free process arguments.
- Keep preflight quiet when the target has no Windows CI job.
- Keep release actions out of template repositories that contain `.notag`.

## 2.5.0 — 2026-09-01

### Added

- Check release versions, GitOps pin values, image references, and malformed CI or GHCR data.
- Support explicit exceptions for standard repository paths that do not apply.

### Changed

- Strengthen exact-commit CI selection, release checks, fixed polling, read-only GitOps checks, and upstream error handling.
- Check repository metadata, package files, release notes, and publication workflow rules.

## 2.4.1 — 2026-08-30

### Fixed

- Report waived preflight checks correctly and keep command output after failure.

## 2.4.0 — 2026-08-30

### Added

- Add a safe `--dry-run` option for push and release commands.

### Changed

- Use shell-free process calls and add Windows regression coverage.
- Include release notes in the npm package.

## 2.3.0 — 2026-08-26

### Added

- Add the DevOps-only `--ignore-100x4` coverage waiver.
- Add package exports, package file rules, public publish data, and cross-platform type checks.

### Changed

- Make version updates transactional and strengthen preflight checks.
- Exclude tests and deployment guidance from npm packages.

## 2.2.2 — 2026-08-24

### Added

- Add `tagit push` for existing commits and fixed-time CI discovery after push.
- Expand the owner-to-DevOps handoff help.

## 2.1.0 — 2026-08-24

### Added

- Split release work into `release` and `release-wait` commands.
- Add read-only notes, post-release CI and registry checks, and fixed polling.

### Changed

- Report all preflight failures and stop CI checks for dirty worktrees.
- Keep template validation active while tagit skips release actions.

## 1.1.24 — 2026-08-23

### Changed

- Require Ubuntu and Windows CI on each `main` push. Gate npm publication on version tags.

## 1.1.23 — 2026-08-23

### Changed

- Require an explicit `--bump X.Y.Z` value for release and dry-run commands.
- Remove automatic version changes.

## 1.1.22 — 2026-08-23

### Fixed

- Make Git commit messages safe for Windows shells and check GitOps paths on Windows.

## 1.1.21 — 2026-08-21

### Fixed

- Restore package versions after dependency updates and stop release when metadata differs.

## 1.1.19 — 2026-08-13

### Changed

- Use `v<version>` tags, such as `v1.1.19`.
