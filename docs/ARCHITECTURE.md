# Architecture (proposed)

PhiFoundry is independently deployable. No PhiOS service is a mandatory dependency.

## R0.2 reference slice

Use a small dependency-light Python core, versioned JSON records and synthetic fixtures first. A web interface and persistence follow once contracts and threat model pass review. Technology choices remain provisional.

| Record | Minimum fields |
| --- | --- |
| Builder | opaque ID, consented display name, skills, interests, visibility |
| Evidence | ID, builder ID, claim, source type, reference, observed time, consent scope, verification state |
| Need | ID, builder ID, resource category, quantity/unit if applicable, constraints, expiry |
| Backer | opaque ID, display name, identity assurance state, visibility |
| Offer | ID, backer ID, resource category, capacity/unit, eligibility constraints, disclosed terms, expiry |
| Match | need/offer IDs, rule version, reasons, unknowns, status |
| Review | evidence/offer ID, reviewer role, method, outcome, limitations, conflict declaration |
| Consent | subject ID, purpose, scope, expiry, withdrawal state |

Identity assurance is distinct from ability or financial capacity. Evidence states: self-reported, source-observed, independently reproduced, disputed, withdrawn. These describe claims rather than people. A source hash establishes integrity, not truth or ownership.

## Matching

Filter by mutually declared categories, compatible units, capacity, constraints, current consent and expiration. Unknown constraints require human confirmation; do not silently assume compatibility. Return explanations and counterexamples; no composite person score, protected-trait inference or paid rank. Stable ordering uses transparent criteria and tie rotation in a later reviewed release. An introduction requires consent from both parties.

## Boundaries

- Public views use explicit publication consent; private evidence stays private.
- Role-based access, scoped credentials, deletion/withdrawal and audit events precede real-user onboarding.
- No payments, equity listings, financial advice, custody, or automated outreach.
- No external code execution or access to secrets by default.

## Optional ecosystem adapters

- [Agentora](https://github.com/MichaelWave369/Agentora): documented local orchestration and opt-in review bridge suggest a future human-reviewed evidence assistant. Outputs are advisory, not verified evidence.
- [PhiMemory9](https://github.com/MichaelWave369/PhiMemory9): its experimental evidence ledger may inform receipt/provenance design. No live store migration or production integration.
- [PhiStream](https://github.com/MichaelWave369/PhiStream): experimental inference research could inform future local model resource needs; it is not a distributed compute exchange.
- PhiCorp and Nevora Codex: proposed governance and ethical alignment, exact interfaces pending inspection.
- PhiOS: optional interoperability, not an onboarding requirement.

All adapters start disabled, with versioned contracts, synthetic tests, operator approval and graceful independent fallback.
