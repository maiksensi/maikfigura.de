# Git Safety Harness

This harness governs git operations. It enforces a non-negotiable force-push rule and requires a manual git safety sensor check before any destructive git command. The goal is to prevent accidental data loss and to make you weigh safer alternatives before any history rewrite on remote branches.

## Non-negotiable force-push rule

- Never force push by default.
- Do not decide to force push independently under any circumstance.
- Before even asking the user about a force push, exhaust and explain safer alternatives such
  as a normal push, pull/rebase with conflict resolution, a new branch, a revert, or a
  follow-up commit.
- Only after you have weighed and rejected every safer alternative may you ask the user for
  explicit force-push approval.

## Git safety sensor

The git safety sensor is currently a required manual check, not a repository hook. Before
staging, committing, pushing, rebasing, or running any destructive git command, inspect:

```bash
git status --short --branch
git diff --stat
git diff --staged --stat
```

The sensor passes only when:

- You know the current branch and its upstream.
- The index holds only the intended files.
- Generated local artifacts remain untracked unless the user explicitly requested them.
- The commit split matches the change concerns.
- The planned push is a normal push.

If the remote rejects a normal push, stop and choose a safer alternative before any force-push discussion with the user.

## Safer alternatives before force-push

Use these before considering any history rewrite on a remote branch:

- Pull or rebase from the remote and resolve conflicts.
- Push to a new branch and open a pull request.
- Add a follow-up commit that corrects the previous one.
- Revert with `git revert` instead of rewriting published history.
- Ask the user to choose between remaining non-rewriting options.

Only after you have weighed and rejected every safer alternative may you ask a force-push
question. That question must name the exact branch, exact command, risk, and rejected
alternatives.
