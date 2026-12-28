# Security audit

Scope: local application source, dependencies/lockfile, configuration, CMS rendering, YouTube integration, inquiry handler, common secret patterns, production builds and local Cloudflare Workers runtime. No public deployment, live cloud account, real CMS permissions or third-party account penetration testing was performed.

## Findings and fixes

| Finding | Risk | Resolution |
|---|---|---|
| 22 npm advisories, including 2 high | Vulnerable transitive packages in CMS/build tools | Patched js-yaml 3.x to 3.15.2, smol-toml to 1.9.1, minimatch 7–11 affected range to 11.0.19, and fflate to 0.7.5 through scoped overrides. No framework downgrade. Full final npm audit reports zero advisories. These overrides need reevaluation when upgrading upstream tools. |
| Body limit enforced after buffering the entire request | Memory exhaustion from oversized chunked requests | Read and count streamed bytes, cancel beyond 16,000 bytes, reject excessive declared lengths. |
| Turnstile checked only `success` | Valid tokens from another hostname/action could be accepted under a shared widget | Require matching frontend hostname and `inquiry` action; cap token size; reset widget after submission/expiry. Live credentials are still absent. Implementation follows https://developers.cloudflare.com/turnstile/get-started/server-side-validation/ . |
| Origin validation trusted matching caller-controlled Host | Host/origin confusion outside a properly configured edge | Production must match NEXT_PUBLIC_SITE_URL exactly; without it only matching loopback preview hosts are accepted. |
| CMS social and channel URLs rendered directly | Unsafe link schemes if malformed data bypassed Studio validation | Runtime HTTPS URL validation; reject embedded credentials. React continues escaping content strings. |
| Optional fields and interests loosely validated | Unexpected payload types and malformed delivery data | Explicit extraction, optional-field typing, approved interest list, required company, length/control-character checks; JSON-only endpoint. |
| Frame embedding unrestricted | Clickjacking | X-Frame-Options DENY and CSP frame-ancestors none; also deny objects and restrict base/form targets. This is a limited CSP, not a nonce-based script policy. |
| Webhook fetch followed redirects | Delivery data could be forwarded to an unintended redirect target | Reject redirects, require credential-free HTTPS URL, retain timeouts and explicit delivery failure state. |

## Verification

- Final full npm audit: 0 critical/high/moderate/low advisories. Initial: 22 total (2 high, 20 moderate).
- Lint and strict TypeScript: pass.
- 14 automated tests: pass, including streamed request limits without Content-Length, unsafe schemes, origin checks, Turnstile hostname/action checks, optional fields, endpoint rejection paths and mocked delivery flow.
- Next.js production, Cloudflare Workers production and Sanity Studio builds: pass after patches.
- Common private-key/Google API key/GitHub token pattern scan of application source/assets/tests: no matches. This is a limited pattern scan, not a guarantee that no secrets exist anywhere. Only .env.example found among application environment files.
- Local browser response-header, endpoint and regression check outcomes are recorded below.

## Remaining launch work

1. Configure a distributed Cloudflare rate-limiting rule for POST /api/inquiry before enabling delivery. No production rule has been created; Turnstile is not a substitute for volumetric request limiting.
2. Set the exact HTTPS NEXT_PUBLIC_SITE_URL, production Turnstile hostname restrictions, site/secret keys and an approved HTTPS delivery webhook. Verify a fresh valid token succeeds and replay/foreign-host tokens fail against real credentials.
3. Verify authenticated Sanity access roles, dataset visibility and CORS in the actual account. No public write API was added and no CMS write token is shipped to the browser.
4. Configure TLS/HSTS at the final production domain after confirming HTTPS. A strict nonce-based script CSP remains a future hardening task; current CSP prevents framing/objects/base/form abuse only.
5. Use Node >=24.15 for installs and CI (the project-local runtime meets this requirement). Keep the lockfile and repeat audits on updates.

No claim of being vulnerability-free or a completed external penetration test is made. The About page has not been edited as part of this audit.

Final browser outcomes: Workers headers and endpoint protection checks passed. The 12-route browser regression suite passed search/filtering, player activation, unavailable delivery handling and mobile navigation/overflow checks with no page errors.
