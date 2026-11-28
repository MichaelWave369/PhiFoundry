# R0.10 validation

The new CI path installs from a lock with npm ci, runs Node tests, builds Vite and runs Chromium via Playwright against the production preview. Four browser tests exercise actual JSON downloads/imports across the portfolio, review, backer, matching and ledger workspaces; pilot hold; a mocked GitHub API rate-limit path; and mobile-width navigation and draft clearing. They use synthetic values only. They do not authenticate people, test actual funding, independently audit accessibility, or test live GitHub metadata.

## Lock bootstrap (temporary)

The authoring environment cannot resolve registry.npmjs.org. Do not fabricate a lockfile. On the first PR run, CI generates a candidate via npm install --package-lock-only --ignore-scripts, uploads dependency-lock, then runs npm ci. Download and inspect package-lock.json, commit it to the PR, and rerun CI. Do not merge until it is committed and CI is green. Deployment on main fails closed when the lockfile is not tracked. The bootstrap path can be removed after the lock is committed. The audit report is advisory, not a security approval; review any findings or audit failures before pilot progression.

## Local run

Node 22: npm ci (after lock committed), npm test, npm run build, npx playwright install chromium, npm run test:e2e. The browser config launches the Vite production preview. CI archives reports and audit output. No tests have been run in the authoring environment for this increment; CI provides execution evidence. Pilot stays held.
