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
