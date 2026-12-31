# Issue Creation Guide

**Complexity Guidelines:**

| Level | Criteria |
|-------|----------|
| `low` | Single file, clear implementation, < 1 day |
| `medium` | Multiple files, moderate decisions, 1-3 days |
| `high` | Architectural changes, new systems, > 3 days |

**Testing Guidelines:**

| Level | Criteria |
|-------|----------|
| `low` | Pure logic, unit testable, no external dependencies |
| `medium` | Requires Discord bot setup, moderate verification |
| `high` | Full GitHub Actions integration testing needed |

### Issue Template for Features

```markdown
## Summary
One-line description of the feature.

## Motivation
Why this change? What problem does it solve?

## Design
- Key decisions and trade-offs
- Architecture overview
- Integration points with existing handlers/systems

## Implementation Plan
- [ ] Phase 1: ...
- [ ] Phase 2: ...

## Open Questions
- Question 1?
- Question 2?

## Success Criteria
- Criterion 1
- Criterion 2
```

### Referencing Issues

- **Branch names:** `feat/feature-name-#123`
- **Commit messages:** `feat(scope): Add feature (#123)`
- **PR titles:** `feat(scope): Add feature (#123)`
- **Closes syntax:** Use `Closes #123` in PR body to auto-close
- **Refs syntax:** Use `Refs #123` for partial progress (doesn't auto-close)
