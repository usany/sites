# Project Instructions

## Auto-commit on git changes

Whenever you make changes that result in tracked git changes, commit them automatically
without waiting to be asked. Follow these rules:

- Use Conventional Commits format: `<type>(<scope>): <description>` where type is one of
  `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `build`, `chore`, `style`.
- Commit only once per task: make a single commit when the work is finished, not
  intermediate checkpoint commits along the way.
- Read the diff before committing (`git diff` / `git status --porcelain`).
- Stage with `git add -A` (respects `.gitignore`).
- Put all of the task's changes in that one commit — do not split them into multiple commits.
- Never commit a broken state (failing tests or builds).
- Refuse to commit likely secrets: `.env`, `.env.*`, `*.pem`, `*.key`, `id_rsa*`,
  `credentials*`, `secrets*`, `*.p12`, `.npmrc`, `.netrc`, or any API keys/tokens/private
  key blocks.
- Do not force-push, do not amend already-pushed commits, do not use `--no-verify` to
  bypass failing hooks.
- Push only if the user explicitly asked to push.

## Reverting changes

When asked to revert a change, use `git reset` and `git restore` instead of `git revert`:

- Undo commits with `git reset` (`--soft`/`--mixed` to keep changes, `--hard` only after
  confirming nothing else would be lost).
- Discard working-tree or staged file changes with `git restore` (`--staged` to unstage).
- Check `git status` before running anything destructive.
- If the commit has already been pushed, ask the user first — resetting would require a
  force-push, which the rules above forbid.
