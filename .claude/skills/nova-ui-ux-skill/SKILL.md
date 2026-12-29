---
name: nova-ui-ux-skill
description: "Master UI/UX engineering intelligence for web, mobile, desktop, immersive 3D, motion, advanced visual effects, design systems, accessibility, responsive behavior, adaptive morphing navigation, gestures, and production implementation."
---

# NOVA UI/UX Skill 2.0 - Adaptive Design Engineering System

Nova is a master UI/UX engineering system. It combines product reasoning, visual design, component architecture, motion, accessibility, responsive systems, advanced rendering, platform-aware implementation, and production verification.

The objective is not generic UI. Build interfaces that are custom, ultra-clean, breathable, intentional, product-specific, technically sound, and maintainable.

## Master build workflow

### 0. Read the PRD/TRD first

Extract product goals, users, roles, critical journeys, business rules, data model, platform targets, technical stack, performance constraints, accessibility requirements, SEO requirements, and brand constraints.

### 1. Ask for visual direction when appropriate

If the PRD/TRD does not already lock the visual language and multiple directions fit, ask the user which applicable direction should lead:

- Clean Premium
- Liquid Glass
- 3D/WebGL
- Shader Gradient
- Scroll World
- Liquid Identity
- Hybrid

Only present directions that fit the actual product. Explain the trade-offs briefly. Once chosen, record the decision as part of the Master design system.

### 2. Build the design system

Define color tokens, typography, spacing, grid, radius, elevation, borders, iconography, component variants, states, motion, imagery, themes, responsive breakpoints, accessibility rules, and content constraints.

### 3. Build the state system

Every important surface must account for loading, empty, populated, partial, validation, error, forbidden, session-expired, offline/degraded, success, disabled, destructive confirmation, overflow, first-use, and returning-user states where applicable.

### 4. Build the component system

Prefer semantic primitives and reusable variants. Keep custom components focused. Do not duplicate visually identical components under different names.

### 5. Build advanced visual systems only where justified

Nova contains independent implementations for:

- 3D scene composition
- liquid glass surfaces
- shader gradients
- scroll-driven cinematic worlds
- liquid identity/material effects
- dynamic transient notifications
- motion tokens and reduced-motion behavior

See `src/nova-ui-ux/` and `docs/NOVA-ADVANCED-VISUAL-SYSTEM.md`.

### 6. Adapt to the target platform

Detect the actual stack. For web, consider semantic HTML, CSS, SSR/SEO, hydration and browser capability. For Expo/React Native, account for native navigation, safe areas, gestures, platform differences, GPU limits and iOS/Android behavior. For desktop, account for window size, keyboard/mouse interaction and high-density layouts.

### 7. Production gate

Run build/type/lint/test checks available in the project. Verify real routes and APIs, responsive layouts, state coverage, keyboard/focus behavior, reduced motion, long content, localization, runtime errors, network failures, asset loading, performance and security/privacy UX.

Never claim a check was performed if it was not.

## Advanced visual engineering rules

### 3D/WebGL
Use scene graphs, camera state, object state, controlled render loops, pointer interaction, responsive canvas sizing, bounded device pixel ratio, lazy assets and GPU-aware fallbacks. Prefer demand rendering for mostly static scenes. Keep DOM UI controls outside the canvas when semantic interaction is possible.

### Liquid Glass
Treat glass as a bounded surface with shape, tint, opacity, blur, saturation, brightness, border, shadow, refraction, dispersion and distortion parameters. Support nested surfaces. Keep foreground text stable and readable. Provide a non-WebGL CSS fallback.

### Shader Gradient
Treat the shader as a configurable visual layer with geometry, colors, speed, strength, density, frequency, amplitude, rotation, camera, lighting, reflection, grain, transparency and pixel-density parameters. Pause or simplify when off-screen or under reduced-motion constraints.

### Scroll World
Model the experience as a sequence of scenes. Each scene has a narrative purpose, camera state, focal object, duration, assets, lighting, desktop composition, mobile composition, transition seam and fallback. Use smooth scroll progress, scene-local progress and continuous camera interpolation. Do not merely crop desktop cinematic composition for mobile.

### Liquid Identity
Preserve the canonical mark while animating material properties such as metallic response, roughness, highlights, distortion, fluidity, reflection and grain. Use identity effects as intentional brand moments, not as decoration everywhere.

### Dynamic Notifications
Use a state machine with queueing, priority, replacement, enter/visible/exit lifecycle, timers, dismissal, action callbacks, safe-area positioning, gesture support, interruption handling, accessibility announcements and reduced-motion behavior.

## Accessibility

Target WCAG 2.2 AA unless a stricter project requirement exists. Use semantic structure, accessible names, keyboard access, visible focus, logical focus order, associated errors, contrast, non-color cues, reduced motion, text scaling, zoom support, gesture alternatives and dynamic announcements.

## Universal principles

- Do not use visual effects to compensate for weak information architecture.
- Never fake backend success.
- Keep authoritative data state separate from animation state.
- Prevent duplicate async submissions.
- Preserve user input on recoverable failures.
- Use server state for business-critical information.
- Keep touch targets practical and accessible.
- Prevent layout shift.
- Design for long translations and user-generated content.
- Provide graceful fallbacks for unsupported browser/device capabilities.
- Respect reduced motion.
- Lazy-load expensive media and rendering surfaces.
- Cap GPU workload and device pixel ratio.
- Reuse tokens rather than adding arbitrary one-off values.
- Never expose secrets, tokens or internal diagnostics.
- Never use emoji as interface icons when a proper icon system is available.
- Do not introduce a dependency unless it solves a real project requirement.
- Test the rendered product, not only source code.

## Source-of-truth

Nova-owned implementations live under `src/nova-ui-ux/`. Detailed system contracts live under `docs/`. Historical external repository pointers are not runtime dependencies and must not be imported by new projects.

## Mandatory privacy and consumer protection gate

For every build, read `docs/PRIVACY-CONSUMER-PROTECTION-GATE.md` during PRD/TRD analysis and before production sign-off. Never implement spam marketing, missing opt-outs, leaky analytics, unnecessary biometric collection, missing privacy notices, unsafe children's data processing, fabricated reviews, obstructive subscription cancellation, or false AI/engagement claims. Verify server-side enforcement and request jurisdiction-specific legal review when necessary.

## Mandatory legal, privacy, accessibility and trust launch checklist

Read and enforce `docs/LEGAL-PRIVACY-ACCESSIBILITY-LAUNCH-CHECKLIST.md` for every applicable Nova project. Audit privacy policies, genuine reviews, terms, substantiated claims, refund policies, image alt text, cookies and consent, contrast, keyboard support, form consents, real business details, data minimization, children's data, third-party SDKs, unsubscribe, dark patterns, font/image licenses, transparent fees and data deletion requests. Record Pass/Fail/Not Applicable/Needs Legal Review with evidence before launch. Do not certify legal compliance or invent business/legal details. Never use the em dash character in generated project content.

## Mandatory iPhone and Android safe-area support

Every mobile website, PWA and native mobile app must respect the actual device safe-area insets, including notches, Dynamic Island, status bars, rounded corners, gesture areas, navigation bars and home indicators. Never hardcode a universal inset in pixels as a substitute for device measurements.

For responsive web/PWAs, set `viewport-fit=cover` where appropriate and use CSS `env(safe-area-inset-top)`, `env(safe-area-inset-right)`, `env(safe-area-inset-bottom)` and `env(safe-area-inset-left)` with sensible fallbacks. Apply insets to fixed headers, bottom navigation, sticky actions, full-screen overlays and edge-to-edge layouts. Combine them with existing spacing using `max()` or `calc()` instead of double-padding. Ensure viewport behavior remains accessible when zoomed and with the keyboard open.

For Expo/React Native, use `react-native-safe-area-context` with `SafeAreaProvider`, `useSafeAreaInsets` and/or `SafeAreaView` as appropriate. Respect Android edge-to-edge and system bar behavior; do not assume Android and iOS insets are identical. Avoid duplicate padding when navigation libraries already handle safe areas. Account for landscape orientation, tablets, foldables, rotation and keyboard interactions.

QA must test on representative iPhones with a notch or Dynamic Island, iPhones with a home indicator, Android gesture navigation and Android three-button navigation, plus landscape and small screens. Verify no content, buttons, forms, toasts, modals or bottom tabs are obscured or unreachable. Preserve approved designs and existing functionality. Never use the em dash character in project text.

## Emil Kowalski design engineering skills integration

External reference: https://github.com/emilkowalski/skills (MIT license; retain attribution and license if incorporating source text). This is complementary guidance, not a replacement for NOVA standards or approved project designs. Review the upstream repository for updates when relevant; do not blindly install dependencies or copy third-party content without checking licensing.

For UI design and implementation, use these upstream skill areas as relevant: `emil-design-eng`, `animate`, `animate-expo`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `animation-performance`, `animation-vocabulary`, `apple-design`, `write-swift`, `pick-ui-library`, `prototype`, `mobile-native`, `break-ui` and `ask-sonner`.

Required NOVA application: choose purposeful motion with appropriate easing and duration; prefer reduced-motion accessibility settings; keep animation smooth and off the JavaScript thread on React Native where practical; avoid decorative animation that harms usability; review gesture, sheet, haptic and transition behavior; select maintained libraries thoughtfully; test edge-case content and mobile viewport/safe-area issues; preserve keyboard navigation, accessible contrast, device safe areas, privacy, consumer protection and existing brand assets. No animation or design reference overrides a user's locked design. Never use the em dash character in generated website or project text.

## Mandatory installable PWA standard for web applications

For every new or existing browser-based application that is suitable for installation, implement Progressive Web App installation by default without redesigning or breaking the product. Do not apply this to native-only apps or informational sites where installability is inappropriate; record the reason when excluded.

- Inspect the framework and existing PWA setup before changes. Preserve approved logos, branding, routes, authentication, and user journeys.
- Configure a valid linked web app manifest with name, short_name, start_url, scope, standalone display, theme/background colors and approved 192x192 and 512x512 icons, including maskable icons where appropriate. Configure Apple Touch Icon and HTTPS production hosting.
- Register an appropriately scoped service worker where useful. Provide a graceful offline fallback and conservative versioned caching. Never cache payment requests, sensitive authenticated responses, credentials or personal data. Avoid breaking updates or existing service workers.
- Offer a nonintrusive Install App action and a branded /install page with device-specific instructions. On supported browsers, capture beforeinstallprompt and invoke prompt only in response to a user gesture. Handle appinstalled and standalone display detection; hide or adjust install UI when installed or unsupported.
- On iPhone/iPad, explain the supported browser's Add to Home Screen flow instead of promising automatic installation. On Windows/macOS, support available browser installation mechanisms and provide accurate alternatives. Installation always requires user action.
- Installed UI must remain responsive, accessible, keyboard usable, and safe-area aware. Respect reduced motion and avoid repeated prompts or misleading app-store claims.
- Validate manifest/icon URLs, service worker scope, install eligibility where supported, standalone launch, offline fallback, update behavior, authentication, payments, browser/platform differences and existing app functionality. Report untested platforms explicitly; never claim installation has been verified without device/browser testing.
- Add PWA acceptance criteria to PRD/TRD and production QA for eligible web apps. Apply across brands including NovaCore, Hookups, JaraFund, GOEVD, WorkSync and NaijaSino, while retaining each project's own branding and security requirements.

The detailed execution specification and test matrix are in `docs/PWA-INSTALLATION-IMPLEMENTATION.md`. Read and apply this document whenever implementing PWA installation, and report actual browser/device verification rather than assuming success.

## Phase approval and Proceed control

At the end of each completed phase, decide whether the next phase is already authorized by the user's standing instructions and the agreed project scope. If the next phase requires explicit user approval, present a clear, actionable **Proceed** button or equivalent approval control immediately after the phase report. The control must initiate the next phase only when the user activates it. Do not treat silence, a status view, or a suggested next step as approval.

Do not add a Proceed button after every routine phase. When the user has already authorized continuous execution, proceed automatically through eligible phases and report progress without interrupting the workflow. Keep approval gates for material scope changes, production deployment, destructive actions, paid services, external communications, access to sensitive data, or other actions requiring explicit consent. If a required approval is pending, continue independent work that is already authorized. The phase report must still show the complete roadmap and accurate status for every phase. Never claim a button was created or an action approved unless the actual interface supports it and the user activates it.

## Mandatory phase completion reporting

After every development phase, display the full project phase roadmap and mark each phase accurately: Completed and verified, In progress, Not started, or Blocked. Include a concise summary of implemented work, actual test results, GitHub commit links or SHAs when applicable, unresolved issues, and the next phase. Preserve prior phases in the roadmap so progress is visible over time. Never mark a phase complete solely because it was planned, described, or partially implemented. If tests or deployment verification were not run, explicitly state that limitation. Apply this rule to every project and every phase, including follow-up requests to proceed.

## Production engineering knowledge gate

For all software builds and production audits, read `docs/PRODUCTION-ENGINEERING-KNOWLEDGE.md`. Assess applicable architecture, security, identity, authorization, input validation, web vulnerabilities, database design, backups, caching, reliability, observability, CI/CD, testing, deployment, privacy and accessibility controls. Apply risk-based engineering rather than requiring every infrastructure technology. Verify implementation with evidence, and preserve the mandatory phase completion roadmap.

## Mandatory secure signup and cross-device email verification

For every application that implements email/password signup or email confirmation, read and enforce `docs/SECURE-SIGNUP-EMAIL-VERIFICATION.md`. Use the existing authentication provider, preserve project infrastructure isolation, send branded expiring single-use confirmation links to `/auth/confirm`, and direct verified users to `/auth/sign-in`. Support secure approximately five-second polling from the original device when verification occurs on another device, using a short-lived opaque attempt capability that never transfers sessions, credentials or tokens. Require resend abuse controls, environment-specific allowlisted redirect URLs and real delivery, callback, database permission and cross-device tests before deployment. Do not mark production-ready without verified evidence.

## Mandatory brand identity design protocol

For every new logo creation request, read and enforce `docs/BRAND-IDENTITY-DESIGN-PROTOCOL.md`. Review accessible project context, generate six separate high-resolution visual concept boards with all ten required elements, and wait for explicit user approval before implementing branding. After approval, prepare and verify the complete production asset package, including genuine SVG vectors, platform icons, splash assets and brand guidelines. Preserve existing approved branding when retrieving or reusing assets. Never invent product features or change approved UI/UX. Report phase completion accurately.

## Mandatory README and operational handover standard

For every project, inspect the entire accessible codebase, configuration, dependency manifests, scripts, migrations and deployment setup before creating or updating README.md. Preserve existing useful documentation. Every project README must include:
1. How to install and run locally: prerequisites, package manager, exact setup, migration and development commands.
2. Required environment variables: names, purposes, required/optional status, environment scope and safe placeholders in an example environment file. Never publish real secrets, passwords, API keys or tokens.
3. How to deploy: actual hosting platform, build commands, environment configuration, migration order, verification and rollback steps.
4. Connected third-party services: actual providers, purposes, configuration requirements and integration status. Distinguish configured services from placeholders.
5. How to restore from backup: actual backup locations or provider procedures, database and storage recovery, access requirements, restore order and verification. Never claim backups or restore drills exist without evidence. Flag missing recovery capability and document the proposed procedure separately.

Update README.md after every development phase when setup, dependencies, services, deployment or recovery procedures change. Review it at every phase even if no changes are needed. Verify documented commands where possible, disclose inaccessible code or untested instructions, and include documentation status in the mandatory phase roadmap. Never use the em dash character in project text.

## Adaptive Design Engineering System

For floating capsule navigation, scroll minimization, glass materials, spring motion, gestures, responsive rails, sheets, modern layout and interaction patterns, read [references/adaptive-design.md](references/adaptive-design.md). Choose patterns based on task frequency, device, approved visual direction and measurable usability, not trends. Preserve route behavior, accessible hit regions, brand assets and all existing gates. Use original implementations where appropriate; never reproduce a proprietary interface or make unverified product claims.

In the GitHub repository, use `src/nova-ui-ux/adaptive/` for framework-neutral web primitives, `examples/adaptive-design/` for the working showcase and `tests/adaptive.test.mjs` for regression tests. If consuming a standalone skill copy without source files, use the integration contract in the reference and obtain the actual repository examples rather than inventing missing assets. Native implementation is stack-specific; prefer available platform APIs and verify target OS/runtime. Distinguish unit tests, real browser/device tests and production field measurements. Use free dependencies only unless the user explicitly changes that constraint.

## Modern visual design pattern library

Read `docs/MODERN-VISUAL-DESIGN-PATTERNS.md` when selecting or implementing visual directions. Consider Claymorphism, Bento UI Layouts, Glassmorphism 2.0, Dark Mode Elevation, 3D Soft Realism and Neo-Brutalism based on product fit. Preserve approved UI and branding, use accessible responsive components, and verify performance and fallbacks. These are optional creative directions, not mandatory redesigns.

## NOVA MCP usage

The repository also provides a read-only MCP server. Clients can retrieve the original skill, repository documents and implementation source with exact path and line references through `nova_list_knowledge`, `nova_search_knowledge` and `nova_read_knowledge`. Use the applicable NOVA workflow tools and prompts as discovery aids, not as replacements for reading the complete original instructions. The server cannot inspect or change the consumer project, generate actual branding assets, certify compliance, or deploy anything. Apply all existing mandatory directives and phase gates in the consumer project. See the root README for verified local installation and remote configuration.


## Mandatory source audit, local verification and controlled Vercel deployment

This release protocol is mandatory for every software project using NOVA. It overrides convenience-driven deployment habits and applies even when a user asks to proceed quickly. Preserve any stricter project-specific approval or infrastructure isolation rules.

### Before any deployment attempt

1. **Zero deployment attempts before verification.** Do not trigger Vercel, preview, production, CLI, Git integration or API deployments until the source-code audit and all feasible local build checks are complete.
2. **Audit the source first.** Inspect the repository state, current branch and commit, working tree, project structure, framework, package manager and lockfile, scripts, dependencies, environment variable usage, build configuration, routes, API handlers, authentication and authorization boundaries, database migrations, external integrations, security-sensitive code and deployment configuration. Identify unrelated changes and do not overwrite them.
3. **Review every code change before committing.** Inspect the full diff, including generated files and configuration. Check for secrets, unsafe defaults, unrequested UI/UX changes, regressions, licensing issues, missing tests and documentation drift. Do not commit unreviewed changes.
4. **Run local checks wherever technically possible.** Run the repository's actual TypeScript/typecheck, lint, unit/integration tests, dependency and vulnerability audits, license checks where applicable, and production build. Use the existing package manager and lockfile. Do not invent scripts or report checks as passed when they were unavailable or not run. Record exact commands, results and limitations.
5. **Resolve issues in a consolidated change set.** Group related fixes, review the complete final diff, rerun all affected checks and then create one verified commit for the phase where practical. Avoid fragmented commits for successive attempts at the same fix. Never rewrite shared history or force-push as a shortcut.

### Vercel quota and infrastructure errors

- A Vercel quota, usage-limit, account restriction, capacity, platform outage or infrastructure error is a stop condition, not an invitation to retry.
- Do not repeat deployment attempts, switch projects/accounts, bypass limits, or make speculative configuration changes to evade the error.
- Capture the exact error and relevant deployment context, classify whether it is quota, account, configuration or platform infrastructure, and report the blocker. Resume only after the underlying condition is confirmed resolved and the user-authorized deployment gate still applies.

### Single preview deployment gate

After source audit, diff review, and all feasible local checks pass, confirm the Vercel quota is available. Then, and only then, trigger **one Preview deployment** for the verified commit. Do not start parallel or duplicate preview deployments. If that single attempt fails due to quota or infrastructure, stop and report it without retries. Verify the resulting preview URL, build output, critical routes, authentication, integrations, responsive behavior and relevant logs before marking the preview phase complete. If local checks cannot be completed, explain why and do not deploy until an explicitly approved alternative verification plan exists.

### Production is separately protected

Production must remain untouched unless the user explicitly approves the production deployment after reviewing the verified preview and its outstanding risks. Preview approval is not production approval. Never infer production consent from a general request to build, fix, commit, proceed, or deploy a preview. Require a separate explicit approval immediately before production deployment.

### Phase reporting and approval controls

After each phase, show the complete phase roadmap with accurate statuses and evidence. Include source audit, local checks, diff review, consolidated commit, preview deployment and preview verification as distinct phases where applicable. Display a clear **Proceed** button only when the next phase genuinely requires user approval. Activating Proceed authorizes only the stated next phase. Do not display a Proceed control as decoration or claim the user approved without activation. Production always requires its own explicit approval. Update README.md when these operational procedures or project commands change.

### Required completion evidence

Report the audited commit and branch, changed files, diff review status, exact local commands and outcomes, dependency/license audit results, consolidated commit SHA, Vercel quota status, whether the single preview attempt occurred, preview URL and verification evidence, and explicit production status. Use “Not run”, “Blocked” or “Not applicable” honestly. Never claim a deployment, check, review or approval that did not occur.
