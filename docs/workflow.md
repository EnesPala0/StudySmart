# GitHub Development Workflow

## Branches

- main: Stable version
- develop: Shared development version
- feature/backend-*: Backend development
- feature/frontend-*: Frontend development

## Start a New Feature

git switch develop
git pull origin develop
git switch -c feature/feature-name

## Save Changes

git status
git add .
git commit -m "feat: describe the feature"

## Push Changes

git push -u origin feature/feature-name

## Pull Request

1. Open a pull request on GitHub.
2. Select develop as the base branch.
3. Select the feature branch as the compare branch.
4. Request a review from the other team member.
5. Merge after review and testing.

## Update Local Project

git switch develop
git pull origin develop

## Rules

- Do not push directly to main or develop.
- Use a separate branch for each feature.
- Write meaningful commit messages.
- Review and test changes before merging.
- Communicate API changes with the team.
- Never commit .env files.