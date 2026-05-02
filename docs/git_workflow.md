# GitHub Workflow for ChattyWednesday

## Goal
Learn free GitHub branching and workflow practices while keeping all commits and merges under your approval.

## Branch Workflow
1. Stay on the main working branch: `v1.2.0` for development.
2. For each new task, create a feature branch from `v1.2.0`:
   - `git checkout v1.2.0`
   - `git pull origin v1.2.0`
   - `git checkout -b feature/goal-tracker`
3. Work locally on the feature branch.
4. Do not commit or push until you confirm the task is ready for review.

## Commit Rules
- Write one clear commit per logical change.
- Keep commit messages concise and descriptive.
- Example:
  - `git add .`
  - `git commit -m "Add shared goal board UI and countdown widget"`
- Only stage files relevant to the feature.

## Push and Pull Request
1. Push branch to GitHub:
   - `git push origin feature/goal-tracker`
2. Open a Pull Request against `v1.2.0`.
3. Share the PR with you for review.
4. Do not merge until you approve the changes.

## Review Process
- I will ask you to confirm the feature and the design before any merge.
- Review includes UI/UX behavior, feature fit, and code correctness.
- After your approval, merge the PR into `v1.2.0`.

## Free GitHub Tools
- Use GitHub.com free repositories and branch/PR workflow.
- Use GitHub Actions if we want automated checks, but only if needed later.
- No paid GitHub services are required for our workflow.

## Deployment after Review
- Once `v1.2.0` is updated and approved, deploy from that branch.
- Use free Render or Fly.io deployment from the branch.
- No deployment happens until you approve the release.
