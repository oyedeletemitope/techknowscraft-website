# Cloudflare deployment

Official documentation checked December 20, 2026: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/ and https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/ . Cloudflare currently recommends vinext for new projects. OpenNext remains a documented alternative; it was not selected because this application has no demonstrated compatibility gap requiring it.

The Next.js app remains runnable with `next dev/build/start`. vinext supplies a separate Workers build using the generated Vite Cloudflare plugin and wrangler.jsonc. No obsolete Pages adapter is used. Node >=24.15 is required by current tooling; npm scripts resolve the local runtime.

Run `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm run build:worker`. After verifying preview, authenticate Wrangler and run `npm run deploy`. Deploy is an explicit operator action; it has not been run here. Configure production environment variables, secrets, domain and Sanity CORS. Keep read/write tokens and webhook URLs server-side. Add a Cloudflare rate limit to POST /api/inquiry before enabling inquiry delivery.

The initial vinext configuration disables optional distributed caching and image transformations. Sanity CDN handles published query traffic; images should receive responsive CDN transforms in the next optimization pass. Validate Workers runtime behavior with the generated output before launch. See QA_REPORT.md for actual build status, not an assumed deployment result.

Verification: the Workers bundle compiled and ran locally on port 8787; all 14 browser-tested routes and discovery/form/mobile interactions passed against that runtime. The standard Next.js build passed separately. `next build --webpack` is not supported in this checkout due to the apostrophe path issue documented in QA_REPORT.md.

Security configuration: NEXT_PUBLIC_SITE_URL must be the exact production HTTPS origin. Without it, inquiry requests are restricted to loopback preview origins. Configure the Turnstile widget for the production hostname; action must be inquiry. Enable distributed Cloudflare rate limiting on POST /api/inquiry before setting delivery credentials. See SECURITY_AUDIT.md. The local request limit is not a replacement for edge rate limiting.
