# CI/CD Architecture & Operations Guide

## 1. CI vs. CD Architecture

The S.S. Global Public School monorepo uses a **split CI + Git-triggered CD** model:

```text
Developer Feature Branch
  │
  ▼ (Open Pull Request -> main)
GitHub Actions CI (.github/workflows/ci.yml)
  ├── Frontend CI (tests, oxlint, Vite build, static SEO HTML verification)
  ├── Backend CI (syntax checks, startup env validation, isolated MongoDB, npm run test:ci)
  └── Backend Docker Build (docker build backend/Dockerfile, no push)
  │
  ▼ (All checks pass -> Merge PR to main)
Automatic Continuous Deployment
  ├── AWS Amplify: detects push to `main`, builds `frontend/` via `amplify.yml`
  └── Railway: detects push to `main`, builds `backend/Dockerfile` and deploys
```

* **Continuous Integration (GitHub Actions)**: Validates code quality, unit/integration tests, and Docker buildability on every Pull Request to `main` and every push to `main`. It never holds production credentials and never deploys.
* **Continuous Deployment (AWS Amplify & Railway)**: Handled natively by the existing platform GitHub integrations when commits land on `main`.

---

## 2. Developer Git Workflow

1. **Create a feature branch from `main`**:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-change-name
   ```
2. **Develop and test locally**:
   * Frontend: `cd frontend && npm test && npm run lint && npm run build`
   * Backend: `cd backend && npm run test:ci`
3. **Commit and push your feature branch**:
   ```bash
   git add <files>
   git commit -m "feat: concise description"
   git push -u origin feat/your-change-name
   ```
4. **Open a Pull Request** targeting `main` on GitHub.
5. **Wait for GitHub Actions CI**: All three required jobs (`Frontend CI`, `Backend CI`, `Backend Docker Build`) must pass.
6. **Merge the Pull Request** into `main`.

---

## 3. Interpreting Failed CI Jobs

* **Frontend CI**:
  * `Run frontend unit tests` failed: A test in `frontend/tests/*.test.js` failed.
  * `Run Oxlint` failed: A lint error was introduced in `frontend/src/`.
  * `Build production bundle` / `Verify static SEO HTML outputs` failed: Vite build error or missing generated route HTML in `frontend/dist/`.
* **Backend CI**:
  * `Run Node.js syntax checks` failed: Syntax error in `server.js`, `src/app.js`, or core modules.
  * `Verify startup environment validation` failed: `server.js` failed to reject missing `JWT_SECRET` or invalid `MONGO_URI`.
  * `Run complete backend test suite` failed: A test in `tests/auth`, `tests/registration`, `tests/students`, or `tests/attendance` failed against the disposable `mongo:7-jammy` service container.
* **Backend Docker Build**:
  * `backend/Dockerfile` failed to build cleanly on Linux (`ubuntu-latest`), such as a broken `package-lock.json` (`npm ci`) or missing file in `backend/`.

---

## 4. GitHub Branch Protection Configuration (Manual Setup)

Configure these settings in **GitHub -> Repository -> Settings -> Branches -> Add branch protection rule** (or **Rulesets**):

* **Branch name pattern**: `main`
* **Require a pull request before merging**: Enabled
* **Require status checks to pass before merging**: Enabled
  * **Require branches to be up to date before merging**: Enabled (recommended)
  * **Required status checks** (exact job names from `.github/workflows/ci.yml`):
    * `Frontend CI`
    * `Backend CI`
    * `Backend Docker Build`
* **Do not allow bypassing the above settings**: Enabled (recommended)
* **Allow force pushes**: Disabled
* **Allow deletions**: Disabled

*(Note: On GitHub Free for private repositories, some branch protection enforcement features may require GitHub Pro/Team or making the repository public. Public repositories support full branch protection rules.)*

---

## 5. Production Deployments, Logs, and Rollbacks

### Frontend (AWS Amplify)
* **Trigger**: Automatic on push/merge to `main` (configured with `appRoot: frontend` in `amplify.yml`).
* **Logs**: **AWS Amplify Console -> App -> Hosting -> Deployments** (click any build to inspect `preBuild` and `build` logs).
* **Rollback**: In **AWS Amplify Console -> Deployments**, select a previous successful deployment and choose **Redeploy this version** (or revert the PR on `main` via GitHub).

### Backend (Railway)
* **Trigger**: Automatic on push/merge to `main` using `backend/Dockerfile`.
* **Logs**: **Railway Dashboard -> Project -> Backend Service -> Deployments** (View Build Logs / Deploy Logs / HTTP Logs).
* **Rollback**: In **Railway Dashboard -> Deployments**, click the menu on a previous healthy deployment and select **Rollback** (or revert the PR on `main` via GitHub).
