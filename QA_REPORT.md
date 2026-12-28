# QA report — December 20, 2026

## Passed
- Standard Next.js 16.5.3 production build (Turbopack), including server-rendered detail/discovery routes.
- Cloudflare Workers production build using vinext 1.4.9, Vite 8 and the generated Cloudflare plugin configuration.
- Workers local runtime started successfully with Wrangler; the same browser suite passed on Next.js and Workers.
- Strict TypeScript check (`next typegen && tsc --noEmit`). Typegen runs first because vinext and Next generate different route types in `.next/types`.
- ESLint: zero errors/warnings in final run.
- Four unit tests covering catalog relationships/search, combined filters, YouTube URL validation and form validation.
- Chrome browser suite: 14 routes return 200; guest search returns the related episode; unmatched search shows the empty state; clearing filters restores entries; category filtering changes results; mobile navigation opens and navigates.
- Unconfigured inquiry submission returns 503 and explicitly says no message was sent. Fixed an origin check that previously rejected valid Next.js requests because the internal URL hostname differed from the browser hostname.
- No browser page errors in successful suite runs. Desktop and mobile screenshots captured and visually inspected in docs/screenshots.
- npm audit --omit=dev: zero reported vulnerabilities after separating standalone CMS tooling from public runtime dependencies.

## Findings and limits
- Full development dependency tree still reports 22 advisories (20 moderate, 2 high), including transitive Sanity CLI minimatch/smol-toml issues. Compatible `npm audit fix` did not clear them. No forced major downgrade applied. Review upstream updates before launch.
- Standard Next Turbopack build passes. Optional `next build --webpack` fails in Next's metadata loader because the absolute workspace path contains an apostrophe. Use the documented default build. Do not treat webpack as verified.
- vinext prints nonfatal RxJS import optimization and dynamic import warnings. Its static classifier lists the home route as unknown; actual local Workers rendering and interactions pass.
- No CMS project/credentials supplied: real editor login, asset upload, publishing and reference queries against a live dataset are unverified. Draft/live preview is not implemented. Studio compilation status is recorded below.
- No authentic episode URLs supplied: external playback and removed/private video behavior need real content verification. Demo episodes clearly display an unavailable-link explanation.
- No inquiry service or Turnstile credentials supplied: real delivery, token validation and production abuse protection are unverified. Configure Cloudflare rate limiting before enabling delivery.
- No public deployment, Lighthouse score, throttled-network measurement or complete WCAG 2.2 audit is claimed.
- Remaining CMS/frontend work includes richer editorial section controls, audio/external podcast links, responsive image transformations, schema-generated query types and final approved legal pages.

See CONTENT_REQUIRED.md and PROJECT_PROGRESS.md. This is a functioning development preview, not a launch acceptance claim.

## Final verification
- Standalone Sanity Studio production build passed after adding sanity.cli.ts and declaring its styled-components peer dependency. Authentication/publication still require a real project.
- Final Workers browser run passed all interactions plus overflow checks at 320, 390, 768 and 1440px. Final homepage desktop/mobile and partnership desktop screenshots are saved in docs/screenshots.
- Final visual regression found stale stylesheet references when rebuilding while Wrangler was running. Restarting Wrangler fixed asset loading. Browser suite now asserts the actual branded body background, and passes on the restarted preview; final screenshots were recaptured. Restart local preview after rebuilding.

## Interface copy cleanup
Removed the hero production badge, preview banner, hero annotation footer, demo show prefixes, placeholder guest promotion and configuration notes from visible copy. Replaced missing-video and inquiry failures with clear visitor-facing messages. Fixture provenance remains documented in source and CONTENT_REQUIRED.md; this cleanup does not make fictional programming real or remove launch blockers.

## YouTube integration
Connected the supplied official channel and replaced runtime demo fallback with a verified 54-upload snapshot (11 long-form and 43 Shorts), retrieved via vidIQ public channel tools. Titles, dates, durations and thumbnails preserve supplied metadata; no view counts, guests or biographies are fabricated. Real YouTube IDs power deferred embeds. Homepage Shorts are capped at four; /shorts lists the full imported selection. Sanity can override videos by YouTube ID without duplicates. Added tests for duration conversion, catalog integrity and CMS merge behavior. API refresh command requires YOUTUBE_API_KEY; credentialed refresh and end-to-end playback remain unverified. Snapshot has no source descriptions where the connector did not return them.

## Security audit update
The previous 22 development-tool advisories are now resolved through documented patched transitive overrides. Final full npm audit reports zero vulnerabilities. Hardened streamed request limits, origin/media validation, Turnstile hostname/action validation, input field handling, CMS external links, webhook redirect handling and security headers. Fourteen automated tests, lint/type checks, Next/Workers/Studio builds pass. See SECURITY_AUDIT.md for scope and outstanding production controls, particularly distributed rate limiting and live credential verification.

## About page update
Replaced the generic About branch with dedicated `/about` route using the supplied brand copy and approved global positioning. Added channel-video collage, five content-format cards, paired mission/vision, editorial questions, decorative globe and partnership CTA. Removed Nigeria-specific positioning from the About copy. Browser checks pass at 320/390/1440px: one H1, five format cards, three real video links, correct partnership destination, no horizontal overflow and no page errors. Desktop/mobile screenshots captured and visually inspected. Lint and TypeScript pass; Workers production build passes. The initial sandboxed Next build hit a CSS compiler port permission error and was rerun with required access.
The escalated Next.js build retry encountered the same local CSS compiler port restriction, so a fresh standard Next build is not verified for this edit. The Cloudflare Workers production build and actual local Workers browser checks pass. This does not block reviewing the updated About page at localhost:8787/about.

## Resend preparation
Added server-side Resend REST API delivery with fixed configured sender/recipient, visitor reply-to and plain-text notifications. Delivery defaults to disabled and additionally requires all credentials plus existing Turnstile validation. Added mocked tests for disabled/missing/invalid configuration, authenticated request payload, omission of tokens from email content, provider failure and malformed success. No real email or account setup performed. Activation instructions are in RESEND_SETUP.md.
Resend verification results: lint and strict type checking pass; all 17 tests pass, including mocked Resend request/failure paths; Cloudflare Workers production build passes. No external email was sent and live delivery remains unverified.

## Landing page and refresh update
Reduced hero typography from up to 65px to up to 44px on desktop and from up to 39px to up to 32px on mobile. Subscribe label is white with a deeper orange background for contrast. Refreshed the channel snapshot through vidIQ: two additional Shorts, 56 total uploads (11 long videos/45 Shorts). Homepage now chooses the newest full-length/podcast episode by date, preventing a stale featured pin or a newer Short from dominating. Added a gated 30-minute GitHub workflow and a tested sync core; details and activation blockers are in YOUTUBE_SYNC.md. The schedule has not been activated: no Git remote or API key is configured.
Final landing browser checks pass at 1440/390/320px: reduced hero font, white Subscribe text, both newly imported Shorts, stable long-form hero and no horizontal overflow. Updated desktop/mobile screenshots were captured; desktop result visually inspected. Lint, strict types, 22 tests and Workers production build pass. The schedule/API credentials remain unconfigured; no remote job or deployment was triggered.
