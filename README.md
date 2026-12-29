# Nova UI/UX Skill

An AI skill for professional UI/UX design, implementation guidance, accessibility, responsive behavior, design systems, advanced visual effects, debugging, and production-quality interface verification.

## Core capabilities

Nova combines a production UI/UX workflow with reference patterns for:

- Custom design systems, typography, color, imagery, layout and information architecture
- Responsive web and native/mobile UX
- Accessibility, localization, forms, backend states and production QA
- Recurring debugging and deployment-failure diagnosis patterns
- 3D/WebGL and React Three Fiber patterns
- Liquid Glass and refractive surface patterns
- Shader Gradient and ambient shader systems
- Scroll-driven cinematic worlds
- Liquid/shader identity treatments
- Expo/React Native interaction and dynamic-notification patterns
- Stack-appropriate motion systems
- Production readiness and Definition-of-Done gates
- Complete production app icon, favicon, PWA, iOS and social-branding setup

## Debugging knowledge

Nova includes reusable debugging lessons from prior application builds in `docs/DEBUGGING-KNOWLEDGE.md`. The debugging workflow covers Vercel/Next.js, monorepos, Supabase, environment variables, OpenAI server boundaries, Expo/React Native/Android, Gradle/JDK, CI/package management, API/backend integration, payments, ORM/database failures, UI runtime issues and visual debugging.

**Debugging rule:** never claim a fix is complete from source edits alone. Trace the root cause, validate the relevant build/runtime behavior, inspect deployment output when applicable, and record recurring lessons.

> **Package status:** the earlier reference package contained larger searchable catalogs and assets. The current GitHub repository contains the Nova workflow/reference layer and is **not yet a byte-for-byte mirror of that historical package**. See `docs/AUDIT-2026-09-27.md`.

## PRD/TRD design checkpoint

Before a significant build, Nova reads the PRD/TRD and identifies the visual directions that actually fit the product. When multiple directions are valid, Nova asks which design language should lead before locking the design system.

Possible directions: **Clean Premium, Liquid Glass, 3D/WebGL, Shader Gradient, Scroll World, Liquid Identity, or Hybrid**.

See `docs/PRD-TRD-DESIGN-SELECTION.md`, `docs/EXTERNAL-REFERENCE-COVERAGE.md`, and `docs/EXTERNAL-REFERENCE-MATRIX.md`.

## Mandatory app icon & branding requirement

**Every website/app generated with Nova must have a complete, production-ready application icon and branding setup by default. A favicon alone is never considered complete.**

Before declaring a project complete, Nova must:

1. **Identify the framework first** — Next.js, React/Vite, Vue, Angular, plain HTML/CSS/JS, React Native/Expo, or another stack — and use that framework's actual conventions rather than creating unused files.
2. **Configure desktop favicons** with at least `favicon.ico`, `favicon-16x16.png`, and `favicon-32x32.png` where the target platform supports browser favicon files.
3. **Configure iOS Home Screen branding** with `apple-touch-icon.png` at approximately 180×180 and the correct Apple Touch Icon metadata. Do not rely only on SVG/favicon assets for iOS.
4. **Configure Android/PWA branding** when the site functions as a web app, including a valid web manifest with `name`, `short_name`, `description`, `start_url`, `display: standalone`, `theme_color`, `background_color`, and icons including at least 192×192 and 512×512 PNG assets. Provide `any`/`maskable` purposes where appropriate.
5. **Configure document/head metadata** for favicon, Apple Touch Icon, theme color, mobile-web-app-capable, Apple mobile-web-app-capable, Apple status-bar style, Apple web-app title, and manifest reference as applicable to the framework.
6. **Configure social sharing** with Open Graph `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, and `og:site_name`, plus Twitter/X card, title, description and image metadata. Prefer a 1200×630 social image.
7. **Use the project's actual approved brand/logo.** Never invent a replacement logo when a project logo exists. Preserve proportions, safe padding, legibility and transparent-background variants.
8. **Organize assets clearly** using the framework's public/static convention. A typical web structure is `/public/icons/` for icon files, `/public/images/` for social assets, and `/public/manifest.webmanifest` for the manifest.
9. **Verify the actual implementation**, not just the source files: browser favicon, iOS Home Screen icon, Android/PWA icon, manifest loading, HTTP 200 icon paths, social metadata, social image, application name, and absence of conflicting favicon/manifest declarations.
10. **Do not finish with a claim that icons were added unless the wiring was actually inspected and verified.**

## Quick integration prompts

### Full workflow
> **Use Nova UI/UX Skill for this build. Read the PRD/TRD, existing design system, and repository first. Build the UI/UX, implementation, responsive states, accessibility, backend states, branding/icon setup, debugging validation, and production QA using the full Nova workflow.**

### Debugging
> **Run the Nova debugging workflow. Read the complete error/build/runtime logs, identify the first root-cause failure, inspect the affected dependency/import/configuration chain, make the smallest correct fix, run available validation and production build checks, verify the deployed behavior, and document any reusable debugging lesson. Do not claim success without verification.**

### Vercel/Next.js
> **Debug the complete Vercel/Next.js log from the first actionable error. Check framework detection, workspace/install topology, aliases, client/server boundaries, Suspense requirements, environment variables, API routes, build output and generated routes. Fix the root cause, rebuild, then verify deployment behavior.**

### Expo/Android
> **Debug the Expo/React Native/Android failure by separating Java/JDK, Android SDK, Gradle, dependency, network, native configuration and application-code failures. Verify the compatible toolchain before changing source code, then rebuild and test the affected flow.**

### Supabase/API
> **Trace the Supabase/API failure end-to-end: environment variables, browser/server boundary, auth, authorization, CORS, request payload, server validation, database/provider configuration and response handling. Fix the earliest root cause and verify both API and UI behavior.**

### Production QA
> **Run the full Nova production-readiness check before calling this build complete. Verify critical flows, responsive layouts, accessibility, UI states, backend behavior, assets/routes, runtime errors, debugging regressions, security/privacy UX, performance and remaining limitations.**

## Skill location

`.claude/skills/nova-ui-ux-skill/`

## NOVA UI/UX Skill 2.0: Adaptive Design Engineering System

Release **2.15.0** (new design-system generation, not a downgrade from 2.14.0). Existing design, branding, PRD/TRD, PWA, secure signup, compliance, debugging and production gates remain authoritative.

- [Adaptive design catalogue and platform guidance](.claude/skills/nova-ui-ux-skill/references/adaptive-design.md): navigation, motion, materials, gestures, responsive layouts and contemporary interaction patterns.
- [Web primitives](src/nova-ui-ux/adaptive/): scroll-responsive capsule, glass fallback, responsive rail/grid and modal sheet.
- [Interactive example](examples/adaptive-design/index.html): responsive navigation, glass, layout and gesture demonstration.
- [Audit and phase tracker](docs/ADAPTIVE-RELEASE-AUDIT.md): limitations and test evidence.

### Local installation and startup

Prerequisites: Git, Python 3.10+ and Node.js 20+ for tests. No npm install or paid API is required for the new web example.

```sh
git clone https://github.com/novacoreng/NOVA-UI-UX-Skill.git
cd NOVA-UI-UX-Skill
python3 scripts/validate_skill.py
node --test tests/adaptive.test.mjs
python3 .claude/skills/nova-ui-ux-skill/scripts/search.py adaptive navigation
python3 .claude/skills/nova-ui-ux-skill/scripts/search.py --design-system "floating navigation"
python3 -m http.server 8000
```

Open http://localhost:8000/examples/adaptive-design/. Serve the root so relative module and stylesheet URLs resolve. On Claude-compatible systems, use the existing plugin or skill distribution entrypoint. The old CLI and historical catalog archive are not present on this branch; do not use nonexistent entrypoints. On another coding assistant, supply the existing SKILL.md and associated references from this repository.

### Environment variables and services

The new example and tests require no environment variables, accounts, network dependencies, database, secrets or third-party service. GitHub hosts this repository only; external design sources are reference links, not bundled runtime dependencies. Each consumer project must document its own providers, actual configuration and required environment variables.

### Deployment and rollback

No hosted demo is configured by this release. To host the example, use a static HTTPS host (e.g. a free plan if suitable) and preserve the repository-relative asset paths. Verify actual URLs, MIME types, CSP, scroll/resize behavior, keyboard focus and device accessibility. Do not publish unrelated private project assets. For rollback, revert the specific release commit or redeploy a previously verified version, without force-pushing history.

### Backup and restoration

Repository source can be recovered from the Git history and a verified local clone. No database/storage backup is required for this example. No independent off-site backup or completed restore drill is claimed. To recover, clone the repository, check out the intended verified commit, run the checks above and serve the example. The missing historical archive must be restored from its original authorized copy, not reconstructed from guesses.

## Phase approval and Proceed controls

After each completed development phase, NOVA reports the full phase roadmap and marks completed, in-progress, not-started and blocked work accurately. When the next phase requires explicit user approval, present a clear **Proceed** button or equivalent approval control that starts that phase only after the user activates it. Do not interrupt continuous work when the user has already authorized the next phases. Keep explicit approval gates for production deployment, destructive actions, material scope changes, paid services and other consent-sensitive operations. A button is not approval until the user activates it. See the mandatory phase approval protocol in the skill entrypoint.

## NOVA MCP 1.0.0

NOVA can also be used as a Model Context Protocol (MCP) server. The original skill remains available at its existing location. This release adds read-only access to the reviewed repository knowledge, including the actual source modules, with exact paths, line ranges and content hashes. It does not execute code in a consumer's project, generate design assets, modify files, run external audits, or deploy applications. Historical missing archives and external vendor pointers are not included.

### Install and run locally

Requires Git and Node.js 24 (Node.js 22+ can run the local tools; Node.js 24 was tested). Python 3.10+ is needed for the original skill validator. No paid API, model API key, database or account is needed for local MCP.

```sh
git clone https://github.com/novacoreng/NOVA-UI-UX-Skill.git
cd NOVA-UI-UX-Skill
npm ci
npm run build
npm test
python3 scripts/validate_skill.py
npm run audit:licenses
npm audit --omit=dev
```

Install into an MCP client supporting stdio with its server configuration (replace the absolute path and use the absolute Node executable if necessary):

```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["/absolute/path/NOVA-UI-UX-Skill/mcp/stdio.mjs"]
    }
  }
}
```

Run the build before connecting. Restart the client after rebuilding knowledge. Direct `npm start` is for protocol use, not a human-facing UI; stdio is reserved for MCP messages. Use the direct Node command in the client to avoid npm stdout banners.

### Remote Streamable HTTP

The Vercel endpoint is `/api/mcp` (with a `/mcp` rewrite). Stateless JSON responses, no persistent SSE stream, no write tools. The remote endpoint requires a bearer token and an explicit host allowlist. Use a client supporting Streamable HTTP and custom authorization headers. OAuth, anonymous public access, browser CORS and legacy SSE are not implemented. A client that requires OAuth cannot use this endpoint directly.

Local HTTP testing on loopback:

```sh
export NOVA_MCP_TOKEN="$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"
export NOVA_MCP_ALLOWED_HOSTS=127.0.0.1:8787
npm run start:http
```

Example remote client configuration (syntax varies by client; replace placeholders securely):

```json
{
  "mcpServers": {
    "nova": {
      "type": "http",
      "url": "http://127.0.0.1:8787/mcp",
      "headers": { "Authorization": "Bearer YOUR_LOCAL_TOKEN" }
    }
  }
}
```

For a later approved deployment, substitute the verified HTTPS endpoint and its separate token. Do not paste actual tokens into shared configs, prompts or GitHub. Some clients support environment variable substitution or secure secret stores; use those when available.

| Environment variable | Requirement and purpose |
|---|---|
| NOVA_MCP_TOKEN | Required for remote; random secret at least 32 characters, separately configured per environment |
| NOVA_MCP_ALLOWED_HOSTS | Required on Vercel; comma-separated exact host names including port if applicable, no URL scheme or path |
| NOVA_MCP_ALLOWED_ORIGINS | Optional; comma-separated exact origins, default deny supplied browser origins. Does not enable CORS |
| NOVA_MCP_PORT | Optional loopback HTTP port, defaults to 8787 |

The stdio server needs none of these variables. The remote server refuses traffic when token or host configuration is absent. Never use HTTP outside loopback. See [.env.example](.env.example).

### MCP tools and quick prompts

| Tool | What it actually returns |
|---|---|
| nova_list_knowledge | All reviewed file paths, resource URIs, line counts and hashes |
| nova_search_knowledge | Ranked keyword search with file and line references |
| nova_read_knowledge | Original file text for a bounded line range |
| nova_get_workflow | Source-linked workflow for a specified area and project context |
| nova_design_direction | PRD/TRD-based design selection instructions |
| nova_adaptive_navigation | Adaptive navigation source and guidance |
| nova_branding_workflow | Six-concept brand approval and asset workflow |
| nova_pwa_workflow | PWA installation and icon requirements |
| nova_secure_signup | Secure signup and cross-device verification requirements |
| nova_compliance_checklist | Privacy, accessibility and consumer protection requirements |
| nova_debug_workflow | Root-cause debugging and verification process |
| nova_production_checklist | Production verification gates |

The nine MCP prompts are `nova_build`, `nova_design`, `nova_adaptive`, `nova_branding`, `nova_pwa`, `nova_auth`, `nova_compliance`, `nova_debug` and `nova_audit`. Each accepts project context and includes the original skill instructions with applicable source links. Resources are discoverable as `nova://knowledge/<repository-path>`. A client should fetch the exact cited sources, not treat a short brief as the complete skill.

- "Use NOVA MCP to read the PRD/TRD, retrieve the suitable design directions, and ask me which direction to use before starting."
- "Use NOVA MCP to retrieve the adaptive navigation code and integrate it without changing existing routes or branding."
- "Use NOVA MCP to plan PWA installation, complete icon setup, and verify the implementation."
- "Use NOVA MCP to implement secure email verification across devices, then test each scenario."
- "Use NOVA MCP to review the existing app against its accessibility, privacy and production gates. Report evidence and remaining issues."
- "Use NOVA MCP to generate six distinct logo concept boards. Wait for selection before implementing the approved brand."
- "Use NOVA MCP to debug the supplied error, test the fix, update README and list all phases with accurate completion marks."

### Knowledge maintenance

The reviewed manifest is `mcp/knowledge-files.json`. It includes repository knowledge, existing implementation examples, and the original skill. Add new public, reviewed source files explicitly, never customer data, credentials, binary assets, vendor checkouts or unreviewed directories. The build validates regular paths, rejects symlink escapes, and generates an ignored, deterministic index. Run tests after any knowledge change. Search is lexical, not AI-generated or semantic; empty results are legitimate. Existing historical documents may contain outdated paths; current source and current directives take precedence. Source paths and hashes identify the exact snapshot. The MCP release version is independent of the skill package version.

### Vercel deployment, services, backup and rollback

No deployment is authorized by this release. Automatic Git-based Vercel deployment is disabled in `vercel.json`. After approval, create or link a Vercel project with repository root as its root directory, use Node.js 24, and configure the remote variables for the exact preview/production hosts. Build with `npm ci` and `npm run build`, then verify the actual Vercel build and function bundle before manually deploying. Validate HTTPS, authentication, host/origin rejection, resource and tool calls, invalid/large input, absence of caching and logs containing request secrets. Verify with the intended real MCP client. Do not enable automatic deployment without approval. Check Vercel plan terms/limits for intended usage; no paid dependency is required, but hosting quotas and commercial eligibility vary. No public unlimited service is promised. Server-wide distributed abuse/rate limiting, OAuth and per-user authorization are not provided; configure appropriate platform controls before broad public or multi-tenant access.

GitHub is the source host; npm supplies pinned open-source packages; Vercel is the planned host, not a configured live service. No database, analytics, payment processor, user accounts or external requests are used by the tools. This is a protocol server, not a user-facing website, so PWA, app icons and mobile safe areas are not applicable to the server itself. The underlying consumer-project directives remain mandatory.

Restore by cloning the last verified Git commit, running `npm ci`, `npm run build`, the test suite and the skill validator. Recreate the remote token from secure configuration or rotate it; do not restore from Git. No database or service-side data backup is required. To roll back a future Vercel release, redeploy the last verified release and matching environment configuration; revert commits rather than force-pushing. No off-site backup or hosted restore drill is claimed.

See [MCP release audit](docs/MCP-RELEASE-AUDIT.md) for verification scope and licensing.


## Mandatory deployment safety and verification protocol

Every project build must follow the [source audit, local verification and controlled Vercel deployment policy](docs/DEPLOYMENT-SAFETY-AND-VERIFICATION.md). No deployment attempts are permitted before the source audit and feasible local checks. Review every code diff before committing, consolidate related fixes into one verified commit, and run TypeScript, lint, tests, dependency/license audits and production builds locally wherever possible. Vercel quota or infrastructure errors are stop conditions. Never retry repeatedly or bypass limits. Only one Preview deployment is permitted after checks pass and quota availability is confirmed. Production remains untouched until the user separately and explicitly approves it. Report the full phase roadmap and show a Proceed control only at genuine approval gates.
