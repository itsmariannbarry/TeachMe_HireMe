# Git guide

| Branch | Purpose |
| --- | --- |
| `mariann-dev` | Android app development and review. |
| `context-store` | Onboarding, workflow, technical references and troubleshooting. |
| `main` | Integration branch for the reviewed release work. The team decides when to open a pull request from `mariann-dev`. |

## Start a change

Check for local edits before switching branches. Fetch the latest remote references and base a short-lived branch on the right destination. This example starts app work for issue 14.

```bash
git status --short --branch
git fetch origin
git switch -c codex/issue-14-android-change origin/mariann-dev
```

Use `origin/context-store` as the base for guide changes. Replace the example branch name and issue number with the ones for your task.

## Commit and open a pull request

1. Review `git diff` and stage the files belonging to the issue by name. Check the staged diff with `git diff --cached`.
2. Run the relevant checks. For app changes, run `npm run typecheck` and `npm run build:android`. For guides, verify the Markdown links and commands against the current app branch.
3. Commit with a message that describes the outcome and push the feature branch.

   ```bash
   git commit -m "Describe the outcome of the change"
   git push -u origin HEAD
   ```

4. Open a pull request against `mariann-dev` for app code or `context-store` for guides. Link the GitHub issue with `Refs #14` and record checks run, screenshots when useful, and any remaining work.

## Update a local branch

```bash
git fetch origin
git switch mariann-dev
git pull --ff-only
```

If a fast-forward fails, use `git status` and `git log --oneline --left-right HEAD...origin/mariann-dev` to inspect the divergence before changing history. Talk to contributors before rewriting a shared branch. Keep dependency changes and their lockfile together. Store credentials in the appropriate local or hosted secret store.
