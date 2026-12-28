# Automatic YouTube refresh

The two previously missing Shorts have been added from verified public vidIQ channel metadata. The local catalog currently contains 11 full videos and 45 Shorts. It remains a snapshot until scheduling is activated.

## Prepared schedule

The repository-root `.github/workflows/youtube-sync.yml` prepares a refresh at minutes 7 and 37 every hour (UTC), plus a manual Run workflow action. It is gated behind repository variable YOUTUBE_SYNC_ENABLED=true and is not running locally. This workspace currently has no Git remote and no YouTube API key; no workflow was pushed or activated.

To activate after the repository/site are ready:
1. Push the repository to GitHub with the workflow on its default branch. The app is in techknowscraft-web; keep that working directory or update workflow paths if deploying it as a separate repository.
2. Enable YouTube Data API v3 and store a restricted key as GitHub Actions secret YOUTUBE_API_KEY. Do not use NEXT_PUBLIC_ or put the key in source files.
3. Connect the repository/default branch to Cloudflare Workers Builds; app root techknowscraft-web, build npm run build:worker, deploy npm run deploy:vinext. Supply the frontend/environment settings described in DEPLOYMENT.md.
4. Allow this scheduled workflow to commit catalog updates to the default branch (or adapt the final step for branch-protected review). It changes only src/lib/youtube-catalog.json, validates updates first, and makes no commit when content is unchanged. GitHub-token pushes do not trigger other GitHub Actions workflows, so use Cloudflare's external Git integration or an explicitly configured deployment step rather than relying on a second push-triggered Action.
5. Set YOUTUBE_SYNC_ENABLED=true and run the workflow manually once. Confirm the resulting Cloudflare build and live page before relying on the schedule.

The GitHub schedule is best-effort; queueing and build time add latency. Reference: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule .

## Channel and format discovery

The sync reads the configured channel's official uploads playlist, pages through IDs, refreshes public embeddable video metadata in batches, skips upcoming broadcasts, and preserves the previous file if API requests fail. It never downloads audio/video files.

The public Data API does not provide a definitive Shorts flag. Existing verified formats remain intact. For new videos, the sync checks membership on the supplied public channel's Shorts tab using JSON metadata, without executing page scripts; explicit #Shorts labels are also recognized. Public-page parsing is a best-effort fallback and may be blocked or change. For an explicit source, set optional repository variable YOUTUBE_SHORTS_PLAYLIST_ID to a YouTube playlist of Shorts maintained by your channel. Entries in it are classified as Shorts.

If Shorts discovery is unavailable, ambiguous new clips of three minutes or less are imported as unclassified and do not become the hero; they remain visible in the full library until confirmed in Sanity or a subsequent successful refresh. Duration alone is not used as proof that a clip is a Short. Future long-form uploads are featured automatically by latest publication date. Short uploads never displace a full episode in the hero. New interviews are featured as full episodes; interview identity is not inferred from duration.

## Local refresh

Set YOUTUBE_API_KEY in .env.local, then `npm run sync:youtube`. Rebuild and restart the local preview to load the updated snapshot. API credentials have not been supplied, so a real credentialed scheduled refresh has not yet been tested. Unit tests cover pagination/ID deduplication, Shorts classification, unchanged catalogs, API failures and automatic latest-episode selection using simulated responses.
