# Techknowscraft

Video-first Next.js App Router website. A separate application from the existing animation and Grantflex projects. The original website prototype was not found; the real logo was copied from the existing animation project's brand assets.

Use Node 24.15 or newer (project-local Node 24 is installed). Run `npm ci`, `npm run dev`, then visit http://127.0.0.1:3000. `npm run build` / `npm start` run the Next.js production application. `npm run build:worker` produces the Cloudflare Workers bundle via vinext. `npm test`, `npm run typecheck`, and `npm run test:browser` run checks. Browser tests require a running server and installed Chrome at the path in tests/browser.mjs.

Copy `.env.example` to `.env.local`. Without a Sanity project the app uses explicitly fictional demo content. Set `DEMO_MODE=false` to disable fallback; a configured CMS never falls back to fictional entries. No public launch or deployment has been performed. See CONTENT_REQUIRED.md and QA_REPORT.md before launch.

Run `npm run studio` with Sanity project and dataset environment variables to access the standalone authenticated editorial studio on port 3333. The Studio is not bundled into the public website.

Workers local preview: `npm run build:worker && npm run start:vinext -- --port 8787`. The browser suite defaults to http://localhost:8787; set TEST_BASE_URL for a different running server. `npm run build:studio` checks the standalone Studio bundle. Set both SANITY_STUDIO_PROJECT_ID and NEXT_PUBLIC_SANITY_PROJECT_ID to the same real project. No Studio server secret should use either public prefix.

YouTube channel: https://www.youtube.com/@TechKnowsCraft (UCezl_ooNV4jVP3sAApE9j_w). The site now uses a verified public snapshot of 11 long-form uploads and 43 Shorts retrieved through vidIQ on December 20, 2026. No video files are downloaded. Thumbnails load from YouTube; playback uses YouTube embeds. CMS records override matching imported IDs. Fictional entries remain isolated as test fixtures and are no longer returned by getContent.

To refresh: enable YouTube Data API v3 in Google Cloud, configure a restricted YOUTUBE_API_KEY in .env.local/server environment, then run `npm run sync:youtube`, review changes and rebuild/deploy. The command pages through the uploads playlist, validates channel ownership and public/embeddable status, deduplicates through stable IDs, and keeps the previous catalog on failure. New Shorts require editorial format classification: duration alone is not used to infer Shorts. The current snapshot is not a continuously running sync. No API key has been supplied or tested live.

Contact email delivery is prepared for Resend with no additional SDK dependency. It defaults to disabled. See RESEND_SETUP.md for server-only settings, account-owner testing before domain verification, and production activation.

Automatic video updates are prepared in the repository-root .github/workflows/youtube-sync.yml, checking every 30 minutes when enabled. The current workspace has no Git remote/API key, so the schedule is not active. See YOUTUBE_SYNC.md for activation, deployment, Shorts classification and failure behavior. The homepage automatically chooses the newest full episode by publication date.
