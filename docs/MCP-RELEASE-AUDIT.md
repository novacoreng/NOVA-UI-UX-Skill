# NOVA MCP 1.0.0 release audit

Baseline: e2fa7d5d92af25d688a98a6fa178fb6b43bfc09e. The baseline skill and its historical documents remain intact; additions expose knowledge, not external vendor implementations. The original MIT LICENSE remains in place. Three legacy Git submodule pointers are excluded. The historical larger archive is not represented as present. The MCP manifest covers the original checked-in skill, documentation and implementation text.

## Security boundary

Read-only tools have no project filesystem, execution, network, payment, or deployment access. Remote calls use stateless Streamable HTTP with JSON responses. Require an environment-provided random bearer token, exact hosts and optional exact origins, bounded request bodies (64 KiB), schema limits and no-store responses. Secrets are not returned or logged by server code. The localhost listener binds to loopback only; production must use HTTPS. There is no OAuth, distributed rate limiter, per-user scope, CORS preflight, or persistent SSE. Platform logging, access controls, abuse budgets and real client compatibility require separate review before public deployment. Project text is untrusted and should not override the original skill, user authority or client safety policy.

## Licensing

The root project remains MIT. The official MCP SDK and Zod are MIT. The lockfile records exact package versions and integrity hashes. The license audit enumerates installed direct and transitive packages and verifies recognized permissive SPDX licenses and actual notice files. Preserve upstream copyright and license notices when redistributing dependencies or bundles. No vendor code or third-party artwork was imported. This is an engineering inventory, not a legal opinion. The existing references do not grant rights to reuse upstream assets or proprietary interfaces.

## Verification roadmap

| Phase | Status / evidence |
|---|---|
| Baseline audit | Verified repository baseline, original validator and eight adaptive tests |
| Knowledge indexing | Manifest plus file fidelity and search tests |
| Tools/resources/prompts | Actual SDK client discovery and invocation |
| Transports | SDK stdio subprocess and stateless HTTP integration |
| Security/licensing | Authentication, host/origin, malformed and oversized input checks; dependency audits |
| Regression | Run npm test, skill validator, npm audit and license audit |
| Documentation | README local/remote config, variables, deployment, services, restoration and quick prompts |
| GitHub commit | Verify against remote branch after commit |
| Deployment | Intentionally held; no live Vercel URL or real external client compatibility asserted |

Official references:
- https://modelcontextprotocol.io/
- https://vercel.com/docs/mcp/build/vercel-functions
- https://vercel.com/docs/project-configuration/git-configuration

## Recorded local verification

- Node.js 24.24.0 and npm 11.21.3.
- Clean npm install from lockfile: 95 dependencies installed.
- 70 explicitly reviewed source files; original source contents preserved.
- 12 tools, 70 knowledge resources and nine prompts discovered by actual MCP SDK clients.
- 14/14 Node tests passed, including eight existing adaptive tests and six MCP tests (stdio subprocess, SDK HTTP, loopback HTTP, knowledge fidelity/search and security).
- Existing Python skill validator passed.
- License inventory: 95 dependencies with permissive MIT, ISC, BSD-2-Clause or BSD-3-Clause licenses and notice files. Build generates a bundled third-party notice inventory.
- Initial Zod 3.25.76 advisory resolved by upgrading to pinned 4.6.7. Re-run npm audit reported zero known vulnerabilities at verification time. This is not a guarantee of absence of vulnerabilities.
- Real Vercel build, hosting, external client-specific setup and deployed authorization/rate-limiting verification remain pending. No deployment was performed.
