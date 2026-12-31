# Architecture Reference

## Project Structure

```
src/
├── cli.ts              # CLI entry point for GitHub Actions
├── index.ts            # Main RepoRelay class and exports
├── config/
│   └── channels.ts     # Channel configuration and routing
├── db/
│   └── state.ts        # SQLite state management (StateDb class)
├── embeds/
│   └── builders.ts     # Discord embed builders (PR, issue, release)
├── github/
│   └── reviews.ts      # GitHub API helpers for piggyback review detection
├── handlers/
│   ├── index.ts        # Handler exports
│   ├── pr.ts           # Pull request events (opened, closed, synchronize, etc.)
│   ├── ci.ts           # Workflow run events
│   ├── review.ts       # PR review events
│   ├── comment.ts      # Issue comment events (including agent-review detection)
│   ├── issue.ts        # Issue events
│   └── release.ts      # Release events
├── patterns/
│   └── agent-review.ts # Shared agent-review detection patterns
└── commands/           # Discord slash commands (not primary focus)
```

### Message Flow
1. PR opened -> Create embed with thread attached
2. Updates (pushes, CI, reviews, merge) -> Post to PR's thread
3. Embed updated to reflect current status (CI, reviews)

### State Storage
- Location: `~/.repo-relay/{repo-name}/state.db`
- SQLite with WAL mode for concurrent access
- Tables:
  - `pr_messages` - PR number to Discord message/thread mapping
  - `pr_status` - Copilot, agent-review, CI status per PR
  - `pr_data` - Cached PR metadata for embed rebuilding
  - `event_log` - Event history for debugging

### Stale Message Handling
If a Discord message is deleted:
1. Bot tries to fetch message -> gets "Unknown Message" error
2. DB entry is cleared
3. New embed/thread is created

Pattern used throughout handlers - check `src/handlers/pr.ts` for implementation.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DISCORD_BOT_TOKEN` | Yes | Discord bot token |
| `DISCORD_CHANNEL_PRS` | Yes | Channel ID for PR notifications |
| `DISCORD_CHANNEL_ISSUES` | No | Channel ID for issues (defaults to PRS channel) |
| `DISCORD_CHANNEL_RELEASES` | No | Channel ID for releases (defaults to PRS channel) |
| `GITHUB_TOKEN` | Yes | For GitHub API access (review detection) |
| `STATE_DIR` | No | Custom state directory (default: `~/.repo-relay`) |
| `REPO_RELAY_SESSION_MAX_WAIT` | No | Max ms to wait for Discord session limit reset (default: `300000` = 5 min). Set to `0` to fail immediately. |
| `REPO_RELAY_BEST_EFFORT` | No | `true`/`1`: exit 0 with a `::warning::` on transient infra failures (Discord 5xx, timeouts, network); definitive config errors (invalid token, disallowed intents, unknown/forbidden channel, missing permissions — see `isConfigError`) still exit 1. Set from the `best_effort` action input. |

## Code Patterns

### Adding a New Handler
1. Create `src/handlers/{event}.ts` with handler function
2. Export from `src/handlers/index.ts`
3. Add case to `handleEvent()` in `src/index.ts`
4. Add event mapping in `src/cli.ts` `mapGitHubEvent()`

### Updating Embeds
Use `buildEmbedWithStatus()` to rebuild embed with current DB status:
```typescript
const statusData = buildEmbedWithStatus(db, repo, prNumber);
if (statusData) {
  const embed = buildPrEmbed(statusData.prData, statusData.ci, statusData.reviews);
  await message.edit({ embeds: [embed] });
}
```

### Thread Operations
Use `getOrCreateThread()` helper to safely get/create threads:
```typescript
const thread = await getOrCreateThread(channel, db, repo, pr, existing);
await thread.send('Update message');
```

## Agent-Review Detection Patterns

The bot detects agent-review comments by matching these patterns in comment bodies:
- `## Code Review Summary`
- `### Agent Review`
- `## 🔍 Code Review`
- `**Verdict:**`
- `## Review Result`
- `## Code Review: PR #\d+`

Status is determined by:
- Approved: `verdict.*approved`, `✅.*approved`, `lgtm`, `looks good to me`, `[x].*approve`
- Changes requested: `changes.*requested`, `⚠️.*changes`, `needs.*changes`, `[x].*request changes`

Patterns are defined in `src/patterns/agent-review.ts` and shared by both detection paths.
