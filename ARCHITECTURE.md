# Architecture

Next.js 16 App Router, strict TypeScript, React, Tailwind 4, and centralized CSS tokens. Server components fetch the content snapshot; interactive filters, mobile navigation, player activation and forms are client components. Shared cards keep artwork and metadata consistent.

`src/lib/content.ts` defines typed content, a single GROQ snapshot query, the Sanity client, search and isolated demo fixtures. CMS failures reach the error boundary rather than silently replacing published material. Public queries expose only published content; no write token is shipped to browsers. Sanity is an independent development/editorial tool. Host and guest references generate profile episode relationships.

The generic section route handles discovery and brand pages. Nested section routes resolve shows, podcasts and people; `/videos/[slug]` provides the player. Unknown routes resolve to not-found. Inquiry delivery requires HTTPS webhook configuration and server-verified Turnstile. Configure Cloudflare rate limiting for `/api/inquiry` before activating delivery. No form records are stored locally.

Known extension points: draft/live preview, richer page settings, generated GROQ TypeGen, native audio support, optimized image srcsets and content pagination at database scale. Current discovery filters the fetched catalog in memory.
