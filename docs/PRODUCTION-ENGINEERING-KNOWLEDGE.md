# NOVA Production Engineering Knowledge

Purpose: Maintain a practical knowledge base for engineering production-ready web and mobile products. These topics are derived from user-supplied screenshots. Apply controls proportionately to the project's scale, threat model, and architecture. Not every application needs a load balancer, Kubernetes, message queue, or microservices. Do not add complexity solely to check a box.

## Architecture, networking and performance
- Load balancing; reverse proxies; API gateways; CDNs; HTTP status codes; HTTPS/TLS.
- Rate limiting; caching; cache invalidation; connection pooling; read replicas; horizontal versus vertical scaling; stateless services.
- Timeouts; exponential backoff with jitter; bounded retries; idempotency keys; circuit breakers; graceful shutdown; health checks.
- Concurrency; async/await; race conditions; memory leaks; character encoding.
- Performance budgets; load testing; cost monitoring and capacity planning.

## Security and identity
- Environment variables and secrets management; secret rotation; API keys; token expiry and refresh; secure session management.
- Authentication versus authorization; two-factor authentication; password reset flows; magic links; passkeys; single sign-on.
- Role-based access control; least privilege; database row-level security; server-side authorization on every protected resource.
- Cookie flags: HttpOnly, Secure and SameSite, according to application requirements.
- Input validation, including server-side validation and safe output encoding; secure file uploads; content security policy; security headers.
- SQL injection; cross-site scripting (XSS); cross-site request forgery (CSRF); server-side request forgery (SSRF); clickjacking; open redirects; path traversal; command injection; mass assignment; insecure direct object references (IDOR).
- Brute-force protections, rate limits and account lockout strategies that avoid denial-of-service against legitimate users.
- Encryption at rest and in transit; password hashing with appropriate salts and modern password hash functions; do not confuse hashing with encryption.
- Dependency vulnerability scanning; authorized penetration testing; secure audit logs. Never expose secrets in logs.

## Data and operations
- Database indexing, normalization, migrations, backups, restore drills, disaster recovery and retention policies.
- Soft deletes only when justified and consistent with privacy/deletion obligations.
- Webhooks: signature verification, replay protection, idempotency, durable processing and error handling.
- Background jobs, cron jobs, message queues and reliable retries where operationally warranted.
- Structured logging, error tracking, monitoring, uptime checks, alerting and distributed tracing when useful.
- Ensure privacy and access controls for telemetry and logs.

## Delivery and software quality
- Automated tests: unit, integration, end-to-end, security and regression tests.
- CI/CD pipelines, code review, branching strategies, semantic versioning and release rollback.
- Staging environments and feature flags for controlled changes.
- Docker and infrastructure as code where appropriate, not mandatory for every simple project.
- API versioning, API documentation and compatibility planning.
- Read official documentation and interpret error messages before guessing.
- Track technical debt and document architecture decisions.

## Privacy, accessibility and trust
- Data privacy and relevant frameworks such as GDPR and Nigeria NDPA, with jurisdiction-specific legal review.
- Accessibility, keyboard interaction, screen reader support and responsive layouts on real devices.
- Consent, data minimization, truthful claims, cancellation, unsubscribe and third-party SDK review are mandatory according to existing NOVA policy documents.

## Required workflow
1. **Discover:** Identify product type, user roles, trust boundaries, personal data, payments, traffic expectations, dependencies, hosting and existing architecture.
2. **Assess:** Mark each knowledge area Applicable, Not Applicable, Planned, Implemented, Verified or Blocked. Explain risk-based exclusions.
3. **Implement:** Prioritize authentication and authorization, input validation, secrets, session security, safe data operations, backups, observability and relevant reliability patterns.
4. **Test:** Verify authorization boundaries, malformed inputs, failures, retries, duplicate submissions, sensitive caching/logging, migrations and restore behavior, and core user journeys. Use staging where needed.
5. **Release:** Require documented test results, rollback/restore plan and environment configuration. Never claim security or production readiness without evidence.
6. **Report:** After each development phase, display the full roadmap with accurate completion ticks, blocked items, test evidence and commits.

## Risk-specific rules
- Payments and financial actions require server-side verification, idempotency, strict authorization, safe retries, audit trails and no sensitive offline caching.
- Multi-tenant applications require tenant isolation, row-level security or equivalent controls, and cross-tenant access tests.
- Authentication flows require secure token storage, expiration, refresh, revocation and abuse protection appropriate to the framework.
- Uploaded files require content and size validation, access controls, storage policies and malware handling when warranted.
- Do not introduce Docker, queues, load balancing or other infrastructure without a demonstrated need.
- Preserve existing branding, functionality, safe-area behavior, accessibility and approved UI. Never use the em dash character in generated project content.

## Production review prompt
> Review this existing project using the NOVA Production Engineering Knowledge reference. Inspect actual code, architecture, dependencies and deployment. Identify applicable risks across security, data, reliability, scalability, observability, accessibility and delivery. Fix confirmed high-priority issues without changing approved UI or inventing functionality. Run tests and report evidence, unverified areas, deployment risks and an accurate phase checklist.
