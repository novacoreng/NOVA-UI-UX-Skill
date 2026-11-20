# NOVA Mandatory Secure Signup, Email Verification and Cross-Device Redirect

Status: Mandatory for projects implementing email/password signup or email verification. Reuse the project's existing identity provider and stack. Do not replace working authentication, invent brand assets, share databases across projects, or deploy before verification.

## Functional contract

1. Signup page: email, password, confirmation, client and server/provider validation, accessible labels, appropriate password rules and clear errors without account enumeration.
2. After accepted registration, show a branded "Check Your Email" state. Do not claim the email arrived unless delivery is confirmed.
3. Send an authorized, branded email with an expiring, single-use confirmation link. Preserve actual project logo and approved sender identity.
4. Use the application-specific allowlisted callback at `/auth/confirm`. Validate the provider token or code server-side or through the provider's secure confirmation API.
5. For missing, invalid, expired, reused or revoked links, show clear safe messages and an accessible resend path. Never log tokens or put them in analytics.
6. After successful verification, display "Email verified successfully" and direct the user to `/auth/sign-in`. Require normal secure sign-in; do not silently transfer credentials or sessions.
7. Cross-device verification: when registration starts on device A and the email link opens on device B, device A should discover verified status through a dedicated, limited, secure status mechanism. Poll approximately every five seconds while the waiting screen is visible, with backoff/stop conditions and a bounded timeout. Pause when hidden or offline, resume safely, and clean up polling on unmount.
8. Status polling must use a short-lived opaque, high-entropy, single-purpose signup-status capability or equivalent server-managed mechanism, stored securely and bound to the registration attempt. It must not reveal passwords, provider access/refresh tokens, confirmation tokens, user IDs, email addresses or sessions, nor permit arbitrary email-address lookup. Enforce rate limits, expiration, no-store responses and non-enumerating status messages. A successful status result only means verified; it never authenticates the waiting device.
9. After verification, device A shows success and offers/redirects to sign-in without forcing a second registration. Device B also shows success and can sign in normally.
10. Resend requires cooldown, per-account/IP/device abuse controls and non-enumerating feedback. Reissue using provider-supported secure semantics, invalidating older links when supported. Do not promise all providers invalidate old links automatically.
11. Tokens must expire and be single-use according to provider guarantees or verified server enforcement. Never place tokens in logs, analytics, referrers or third-party redirects. Use strict redirect allowlists.
12. Configure per-environment public site origins and confirmation redirect allowlists for development, preview and production. Never point preview email links at production or leak production secrets into preview.
13. Preserve existing branding, accessibility, responsive safe areas, auth/session policy, project-specific database and infrastructure isolation, and other integrations.
14. Avoid sending verification emails through unconfigured or unverified SMTP providers. Verify delivery and sender authentication where appropriate, and handle bounces, delays and outages.

## Configuration template

- `SITE_URL=https://yourapp.com` is a placeholder to replace with the actual environment-specific origin.
- Callback: `https://yourapp.com/auth/confirm`
- Sign-in route: `/auth/sign-in`
- For development and preview, use the actual trusted origin for that environment and configure provider redirect allowlists accordingly.
- Do not commit SMTP passwords, API keys, confirmation secrets or tokens.

## Security implementation notes

- Use a provider-supported verification callback and validate state, token, expiry and intended action before marking verified.
- Prefer backend polling against a minimal verified/pending/expired status endpoint using an opaque one-time registration-status identifier. Store only an appropriately hashed status capability server-side when practical, set a short TTL, and prevent replay/guessing.
- Do not use public tables, RLS bypass, open subscriptions or email-address-only endpoints to expose account verification states.
- If the auth provider automatically signs in on confirmation, explicitly design the flow to avoid granting or transporting that session to the original device; ensure intended sign-in requirements are enforced.
- Protect auth callback from open redirects and avoid sensitive query strings in client telemetry or third-party requests.
- Use appropriate CSRF, cookie, session, rate-limit and email-abuse controls for the existing stack.

## Mandatory test matrix

- Desktop signup, mobile email confirmation, desktop auto-detects verified, desktop navigates to sign-in.
- Mobile signup, desktop confirmation, mobile auto-detects verified.
- Same-device signup and confirmation.
- Missing, expired, invalid, reused and tampered links.
- Resend cooldown, duplicate clicks, rate limiting, delayed email and multiple verification emails.
- Offline and failed-network recovery, polling timeout, hidden tab and return.
- Preview/development/production redirect isolation and provider allowlists.
- Auth persistence, logout and no session/token transfer across devices.
- Unauthorized status polling, enumeration attempts, token/log/analytics leakage, and database row permissions.
- Branded email delivery to a real inbox, link opening, responsive screens and accessibility.

## Production gate

Do not deploy or mark complete until build, automated tests where available, actual verification email delivery, secure callback, status polling, database permissions, environment redirects, resend and representative cross-device tests are verified. Report evidence and remaining gaps. If live inbox/device access is unavailable, keep status Blocked or Unverified rather than claiming completion.

## Reusable prompt

> Implement NOVA's Secure Signup, Email Verification and Cross-Device Redirect standard using this application's existing authentication provider and stack. Preserve existing branding, database isolation, features and session security. Add secure signup, branded confirmation email, /auth/confirm, /auth/sign-in, safe five-second cross-device status polling, abuse-resistant resend and environment-specific redirects. Test delivery, database permissions, invalid/expired/reused links and desktop/mobile cross-device scenarios. Do not deploy before verification; report phase statuses and evidence.
