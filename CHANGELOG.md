# Changelog

All notable changes to repo-relay are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/). Consumers reference the moving major
tag (`blamechris/repo-relay@v1`) or a pinned release tag.

Entries were back-filled from git tags and merged pull request titles; PR numbers
are in parentheses.

## [Unreleased]

### Changed
- CI disables npm's implicit audit and funding calls on every install (#195).
- The repository's own notify workflow is pinned to the v1.3.0 release tag (#194).

## [1.3.0] - 2026-09-04

### Fixed
- Pin the action to a Node ABI that better-sqlite3 ships a prebuilt binary for (#193).
- Setup wizard no longer tells users to enable privileged gateway intents (#186).
- `init` is dispatched to the setup wizard (#184).
- EOF or cancellation mid-prompt in the wizard exits non-zero with the cancellation message (#187).

### Changed
- CLI lazy-loads the Actions runtime so the init path stands alone (#188).
- Generated and dogfood workflows carry the job timeout and bot-skip fixes (#189).

## [1.2.0] - 2026-07-16

### Added
- `best_effort` input: tolerate transient infrastructure failures while still failing on configuration errors (#172).

### Changed
- Documented cache ref-scoping and removed a stale payload-logging mention (#165).
- State is persisted through `actions/cache` on GitHub-hosted runners (#164).

## [1.1.0] - 2026-06-09

### Added
- Full treatment for human PR reviews; the review-reply cascade is filtered by `author_association` (#163).

### Changed
- Extracted shared create/update helpers in the handlers and merged the `getOrCreateThread` twins (#162).
- Added coverage tooling and tests for the PR lifecycle, review checks and malformed payloads (#161).

### Security
- SHA-pin the self-reference in the repository's own workflow (#160).

## [1.0.2] - 2026-06-09

### Added
- Swarm audit report of the codebase (#147).

### Fixed
- Review detection paginates, logs non-2xx responses and fixes the `base_branch` upsert (#158).
- Run the WAL checkpoint on error exits and harden the Discord client lifecycle (#155).
- Recover archived threads and stop dropping piggyback notifications (#154).
- Enforce Discord limits for thread names, the labels field and CI replies (#153).
- `handlePrOpened` is idempotent (#152).
- Map every `workflow_run` conclusion and fail safe on unknown ones (#151).
- Correct the generated workflow template for consumers (#150).
- Fix the `actions/cache` recipe, permission table and cascade-filter claims in the docs (#149).

### Changed
- Pass inputs through the environment in the validate step (#159).
- Remove dead code: slash commands, the `issue_data` table and payload logging (#157).
- Restore the lint toolchain, guard the committed `dist/` and support current Node versions (#148).

### Security
- Author-gate agent-review detection and escape masked links in descriptions (#156).

## [1.0.1] - 2026-05-27

### Added
- Security alert notifications (#99).
- Push notifications for default-branch pushes and force pushes (#84).
- Link buttons and CI failure details on PR embeds (#89).
- State metadata encoded in embed footers (#104).
- Retry with exponential backoff for Discord API errors, extended to channel and message fetches (#78, #81, #83).

### Fixed
- Retry when the Discord session limit is exhausted (#120).
- Wait for the Discord ready event before checking permissions (#113).
- Run schema migrations before table creation to fix an `entity_number` error (#97).
- Reduce Discord session consumption with pre-filtering and budget logging (#91).
- Truncate long commit messages in push embeds (#88).
- Resilience and bug fixes from the swarm audit (#109, #110).

### Changed
- Documented `REPO_RELAY_SESSION_MAX_WAIT` in the environment variable table (#124).
- SHA-pin `actions/checkout` and `actions/setup-node` (#125).
- Consolidated recovery logs (#107).

## [1.0.0] - 2026-02-04

### Added
- Initial release: GitHub to Discord notifications for pull requests, CI, issues and releases, with a threaded embed per item.
- Setup wizard with project type templates and deployment support (#31, #62, #65).
- Deployment status notifications (#50).
- Threaded issue embeds with lifecycle management (#42).
- Scheduled review polling for open PRs (#66).
- Channel search fallback when state is lost (#55).
- Discord bot permission validation on startup (#22).
- Unit tests and a CI workflow (#20).

### Security
- Addressed audit findings (#27).

[Unreleased]: https://github.com/blamechris/repo-relay/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/blamechris/repo-relay/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/blamechris/repo-relay/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/blamechris/repo-relay/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/blamechris/repo-relay/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/blamechris/repo-relay/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/blamechris/repo-relay/releases/tag/v1.0.0
