# R0.2 React discovery demo

The GitHub Pages site is a static React/Vite prototype using fictional fixtures only. Search, resource filtering, review-only compatibility, consent withdrawal simulation and an introduction safeguard preview are client-side. No signup, account, persistence, real identity verification, external contact, analytics, money or backend exists. Refresh resets all state. Do not enter personal data.

## Local
Node 22: npm install, npm test, npm run dev. npm run build generates dist; npm run preview serves the build. Direct dependencies are exact-pinned; the dependency lockfile still needs to be generated and reviewed in a networked environment before switching to npm ci. No production readiness claim.

## GitHub Pages
Repository Settings > Pages > Build and deployment > Source: GitHub Actions. Merge the reviewed PR into main and monitor the Validate and deploy PhiFoundry workflow. The expected project URL is https://michaelwave369.github.io/PhiFoundry/ (not confirmed live until deployment succeeds). Relative Vite base supports project paths; no router or backend needed. PR validation never deploys.

## Limitations
The model is a narrow client-side prototype rather than the full versioned portfolio contract from the roadmap. Consent is simulated, not an access-control system. Offers are fictional and matching is not verification. Local delivery still needs location confirmation. Real onboarding requires security, privacy, moderation and governance gates.
