# Optional ecosystem adapter proposals (R0.9)

No adapters are implemented or enabled. PhiFoundry remains independently deployable. These are interface proposals, not claims about current capabilities of external repositories.

| Candidate | Proposed boundary | Never imply |
|---|---|---|
| Agentora | Human-requested advisory review of bounded consented claim packet | Verified identity, independent review or automatic decision |
| PhiMemory9 | Local provenance receipt for consented minimal event references | Truth, authenticated fulfillment or permanent public storage |
| PhiStream | Optional description of local compute requirements and constraints | Distributed resource availability or verified capacity |
| PhiCorp / Nevora Codex | Proposed policy alignment and governance review | Ratified governance or shared ownership |
| PhiOS | Optional local interoperability | Required membership or remote access |

## Proposed contract v1

Request: schema version, opaque request ID, adapter name, operation, purpose, consent scope and expiry, bounded allowlisted payload. Response: same request ID and version, outcome (advisory / unavailable / rejected), bounded result, explicit limitations and source references where appropriate. Authentication, replay protection and retention policy are required for real integrations; no secrets or personal data by default. An unavailable, rejected, expired or unknown-version response leaves the standalone workflow available and never promotes verification status.

Before implementation: inspect current upstream contracts; agree on schemas, least-privilege permissions, opt-in policy and ownership; test synthetic valid, malformed, replay, revoked, timeout and unavailable scenarios. External content is untrusted. No external execution, public publication, automatic outreach, payments or mutation of existing stores. Disable by default; separately approve production use.
