# Resend contact delivery

The integration is prepared, not activated. No account, sender domain, inbox or API key has been assumed. No real emails were sent during development; automated provider tests use mocked fetch responses.

## Configuration

Create a Resend account and a restricted sending API key. Keep the API key in `.env.local` for local development and Cloudflare server secrets for deployment; never use a NEXT_PUBLIC_ prefix. Configure:

- CONTACT_DELIVERY_PROVIDER=resend
- CONTACT_DELIVERY_ENABLED=false (leave false until ready to test/activate)
- RESEND_API_KEY: server-only API key
- CONTACT_FROM_EMAIL: bare sender email address on a Resend-verified domain
- CONTACT_TO_EMAIL: bare receiving inbox address, selected by the owner
- TURNSTILE_SECRET_KEY and NEXT_PUBLIC_TURNSTILE_SITE_KEY
- NEXT_PUBLIC_SITE_URL: exact frontend origin for the deployment

For initial account-owner testing before buying a domain, Resend provides `onboarding@resend.dev`. Its test-sender restrictions apply: use the account-owner email as the recipient. Public sending needs a verified domain. Official references: https://resend.com/docs/api-reference/emails/send-email and https://resend.com/docs/knowledge-base/403-error-resend-dev-domain .

## Activate and verify

1. Configure the sender, receiving inbox and server secrets. Keep delivery disabled until the owner is ready for an actual test email.
2. Configure Turnstile hostname restrictions and distributed Cloudflare rate limiting as documented in SECURITY_AUDIT.md.
3. Set CONTACT_DELIVERY_ENABLED=true on the intended test deployment and restart/redeploy as needed. The Turnstile public site key and site origin are frontend/build configuration.
4. Submit an owner-approved test inquiry. Confirm Resend accepted it and the intended inbox actually received it; check spam as well. API acceptance alone is not proof of inbox delivery.
5. Once a production domain is ready, verify its DNS records in Resend, replace the test sender, and repeat the inbox test.

The handler sends one plain-text notification per inquiry. The sender and recipient are fixed in server configuration; the visitor becomes reply-to. No acknowledgement email is sent to the visitor. No submitted information or keys are logged. Provider errors, redirects, timeouts and malformed acknowledgements fail without claiming success. Site copy says submitted only after provider acknowledgement.

The previous HTTPS webhook mechanism remains an explicit alternative with CONTACT_DELIVERY_PROVIDER=webhook; it also requires CONTACT_DELIVERY_ENABLED=true. Resend does not fall back to a webhook on failure.
