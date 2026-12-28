# Content model and editorial workflow

Schemas in `sanity/schema.ts`: video, show, podcast, person, category, siteSettings, homepageSettings, partnershipSettings. Required titles, slugs, video IDs and dates are validated. Images support hotspot and alt text. Category/people/series references prevent duplicate relationships.

Configure a Sanity project and production dataset. Add localhost:3333 and the eventual Studio domain to Sanity CORS. Invite editors through Sanity's role system. Start Studio, create categories and people, create shows/podcasts, then create videos with their references. Publish documents. Choose the featured episode and featured collections in Homepage Settings. Set official links/contact/logo in Site Settings. Publish changes and allow 60 seconds for revalidation.

Only one document of each settings type should be created. Episodes are linked from the video side. Studio authentication and write authorization are handled by Sanity. Public content must be approved before publishing. Draft preview and live editing are not implemented yet; editorial login/publish validation needs a real project. External platform links and optional verified media statistics are modeled but not yet rendered.
