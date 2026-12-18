# Adaptive Design Engineering System | release 2.15.0

Audit date: 18 December 2026. Baseline main: `af9bed485d794508d6c2962e875a088d2609a7ee`. The "2.0" label is a system generation; the monotonically increasing package version is 2.15.0.

## Audit findings

- Baseline tree: 62 text files, including existing instructions, 23+ engineering/design docs, TypeScript design primitives, plugin metadata and fallback search. Existing instructions and original runtime files are retained.
- Existing metadata pointed at absent canonical search/design-system scripts and an absent CLI. Corrected to actual fallback search and example paths. The historical 682-file archive is not checked into this repository; restoring it requires the original authorized distribution. Historic snapshot documents remain historical, not release claims.
- Existing navigation and liquid-glass TypeScript modules describe contracts/configuration; the new web modules implement interactive behavior without replacing them.
- Existing metadata declares MIT. No external source or proprietary assets were copied into the new example; icons are original simple geometric paths. No new runtime dependencies or paid services.
- Local Chromium entrypoint is broken (browser executable unavailable); no browser visual, real native device, assistive tech or field-performance test is asserted.

## Phase tracker

| Phase | Status | Evidence |
|---|---|---|
| Repository baseline audit | Complete | Tree and all 62 text files retrieved; existing validator passed |
| Official guidance and pattern catalogue | Complete | Linked Apple, Android, W3C and web.dev sources in adaptive-design reference |
| Reusable web components and layout | Complete for reference implementation | Scroll controller, material CSS, rail/grid, modal sheet |
| Interactive example | Implemented | Static HTML, modules, real links and controls; browser rendering pending |
| Accessibility, performance, privacy, licensing knowledge | Complete as guidance | Contracts and test gates documented; no blanket compliance claim |
| Regression/forward check | Complete for automated scope | Eight Node tests and independent read-only scenario review; corrected pointer and input focus issues |
| Package docs and metadata | Complete | Version bumped; real entrypoints; setup, services, deploy and recovery |
| Native/real-browser/field checks | Blocked in current environment | Chromium binary unavailable; no native app or simulator supplied |
| Historical package sync | Blocked | Original full archive not supplied |
| GitHub commit | Verify via release commit and remote tree | No force push; only changed/new paths |

## Manual QA before applying components in production

1. Open example at 320, 375, 430, 768 and 1440 CSS px; scroll down/up and repeat with small jitter, overscroll and rapid reversal.
2. Check tab labels using screen reader, 200% zoom and large text; tab through controls; verify focus not behind nav. Press during transition; cancel touch; verify no route change.
3. Dark/light, forced colors, reduce motion and reduce transparency; inspect contrast over bright and dark content and confirm opaque fallback.
4. Open/close sheet by button, Escape, Android back if integrated and drag; verify focus returns, background is not interactive, keyboard and rotation safe.
5. Test on iPhone with notch and Android gesture/three-button navigation, landscape and foldable if supported. Verify correct native navigation and insets with actual app.
6. Profile scroll responsiveness, compositing and layout shifts on low-end devices. Measure p75 Core Web Vitals after real deployment, not from this unit suite.
7. Verify existing app authentication, routes, APIs, privacy, accessibility, data states, PWA installability when applicable, and approved assets before shipping.

New examples use static educational content, not fake product capabilities or a reproduction of an existing application's UI.

The repository previously declared MIT without a root license file. The new root LICENSE reflects the existing Nova author and MIT metadata. This does not grant rights over external referenced software, proprietary design assets, fonts or historical vendor content. HTTP smoke check verified HTML, both modules and CSS returned 200 with expected content types.
