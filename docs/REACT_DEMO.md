# R0.3 React discovery and portfolio demo

The GitHub Pages site is a static React/Vite prototype using fictional fixtures only. Search, resource filtering, review-only compatibility, consent withdrawal simulation and an introduction safeguard preview are client-side. No signup, account, persistence, real identity verification, external contact, analytics, money or backend exists. Refresh resets all state. The private portfolio tab accepts a pseudonymous draft and supports an explicit, reviewed JSON download. No persistence or upload is performed by the app; leaving the portfolio tab clears its draft. Private scratchpad notes and unexpected fields are excluded from exports. Avoid sensitive or personal information. Downloaded files are controlled by the visitor and are not deleted by clearing the worksheet.

## Local
Node 22: npm install, npm test, npm run dev. npm run build generates dist; npm run preview serves the build. Direct dependencies are exact-pinned; the dependency lockfile still needs to be generated and reviewed in a networked environment before switching to npm ci. No production readiness claim.

## GitHub Pages
Repository Settings > Pages > Build and deployment > Source: GitHub Actions. Merge the reviewed PR into main and monitor the Validate and deploy PhiFoundry workflow. The expected project URL is https://michaelwave369.github.io/PhiFoundry/ (not confirmed live until deployment succeeds). Relative Vite base supports project paths; no router or backend needed. PR validation never deploys.

## Limitations
The model is a narrow client-side prototype rather than the full versioned portfolio contract from the roadmap. Consent is simulated, not an access-control system. Offers are fictional and matching is not verification. Local delivery still needs location confirmation. Real onboarding requires security, privacy, moderation and governance gates.

## Portfolio contract
`phifoundry.portfolio.v1` is a bounded, allowlisted self-report packet, not a verified identity or published listing. No existing repo or evidence link is required. Any edit revokes export consent. The current UI is not a secure storage vault or production onboarding system.
