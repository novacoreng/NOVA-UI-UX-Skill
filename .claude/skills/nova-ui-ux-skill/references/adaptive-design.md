# NOVA UI/UX Skill 2.0: Adaptive Design Engineering System

Read this guide when adding navigation, motion, materials, gestures, contemporary layouts or interactive surfaces. Apply only patterns that solve actual product needs. Respect design locks, real functionality, brand approvals, free-plan constraints, no em dashes in product copy, existing PWA/security/consumer-protection rules and phase reporting.

## Selection catalogue

| Pattern | Use when | Avoid or fall back to | Acceptance check |
|---|---|---|---|
| Adaptive morphing floating capsule | Frequent destinations in a scrolling mobile feed | Dense transactional navigation; keep stable bar or rail | All routes remain reachable as it shrinks |
| Responsive navigation rail/sidebar | Larger windows and multi-section workspaces | Few tasks in tiny viewport | Preserve selection/history while resizing |
| Liquid Glass / translucent materials | Separate controls from moving content | Dense text, critical financial forms, weak contrast; opaque surface | Check bright/dark imagery and OS preferences |
| Contextual toolbar | Selection produces relevant actions | Replacing top-level navigation | Selection can clear; actions have labels |
| Command palette | Many searchable desktop commands | Sole path to essential tasks | Escape, focus return, searchable keyboard actions |
| Collapsing header | Content needs greater vertical space | Hiding search or required context | Restore on reverse scroll and focus |
| Bottom sheet / drawer | Scoped options or details preserve context | Long multi-step forms; use full page | Close button, Escape/back, focus, keyboard and drag alternative |
| Shared-element/morphing card | Detail expands from a known source | Unrelated screens or emergency actions | Preserve identity and fallback to direct transition |
| Bento / adaptive dashboard | Different content priorities benefit from spatial grouping | Inconsistent reading order or arbitrary tiles | DOM order matches reading order at every breakpoint |
| Masonry / media gallery | Variable-height visual content | Sequential instructions | Reserve image size; keyboard reading order |
| Split view / master-detail | Parallel list and detail on desktop | Unreadable narrow columns | Stack on narrow viewport; preserve item |
| Container-driven components | Same component occupies different widths | Global breakpoints alone | Test embedded sidebars and full-page contexts |
| Progressive disclosure | Advanced options or long information | Hiding required price, risks or terms | Visible summary and obvious reveal action |
| Skeleton / progressive loading | Expected layout before data arrives | Fake results and indefinite skeletons | Clear timeout/error and stable geometry |
| Optimistic reactions | Low-risk reversible social action | Money, permissions, payments or safety-critical changes | Roll back and announce real failure |
| Scroll-driven storytelling / 3D | Narrative or spatial product exploration | Core controls or reduced-motion context | Static content path, pause when offscreen |
| Toast / live feedback | Non-blocking confirmation or status | Critical persistent errors | Appropriate live region; no focus theft |
| Gesture + haptics | Natural dismissal or reorder on supported hardware | Gesture-only operation, gratuitous vibration | Button and keyboard equivalent, cancelled gesture safe |

## Adaptive navigation contract

Maintain one authoritative destination model; route, access control, tab history, deep links and back semantics remain in the application router. Do not create a second route store inside animation. Keep all destinations accessible with meaningful labels, badges and non-color current-state cues. Separate primary actions from navigation unless explicitly approved.

Default tuning: cumulative down travel 30 CSS px and up travel 18 CSS px; expanded within 12 CSS px of top. Use hysteresis, clamp rubber-band overscroll, and reset on actual scroll-container or route changes. Tune against real content. Freeze geometry during active pointer presses; restore while keyboard focus is inside. Disable morphing for reduced motion, desktop rail and explicit user preference. Do not hide destinations; minimize decorative space, not hit regions. Target 48 CSS px on web, 44 pt on iOS and 48 dp on Android as NOVA ergonomic defaults. WCAG AA minimum is not the same as these targets.

Reserve stable content clearance at the maximum bar height, including all actual device insets; handle IME/keyboard, landscape, zoom, RTL, text expansion, screen readers and sticky overlays. Use fewer primary tabs or stable wrapping when space fails. Test nested scroll regions, inertia, jitter, rapid reversal, focus, navigation state, interrupted animation and orientation changes. Prefer platform-native components where available.

Web reference: repository `src/nova-ui-ux/adaptive/navigation.mjs` + `adaptive.css`. `mountAdaptiveNav(nav, {scrollRoot, enabled})` returns reset, setEnabled and destroy. Integrate with existing route callbacks; call reset after route changes and destroy on unmount. Use an accessible nav landmark containing genuine links; manage current route using aria-current. Provide labels for icons even when visually compact.

## Materials and motion

Use a bounded glass surface only where layering improves hierarchy. Prefer opaque, legible fallback by default; progressively enable backdrop blur with feature detection. Never claim CSS blur implements Apple's proprietary optical material. Ensure contrast on actual backgrounds, including moving and worst-case video. Respect forced colors and reduced transparency where supported; offer a manual opaque toggle if required. Avoid nested full-screen blur, continuous refraction rendering and gratuitous shaders.

Use motion to explain origin, destination, continuity and hierarchy. Default 150-300ms; tune by distance and urgency. Use damped spring response for spatial motion, ease-out entrance and short exit; avoid rebound that moves touch targets or triggers layout churn. Use transform/opacity when feasible; resizing a small isolated navigation bar is acceptable when profiled. Use one passive scroll listener with frame coalescing, clean up on unmount, pause offscreen work and avoid animating the entire document. Reduced motion means optional spatial motion is removed, not simply sped up. Native gesture animations should use native/UI-thread facilities when possible.

## Gesture and layout contracts

Provide explicit controls for all drag, swipe, long-press and pinch actions unless inherently essential; support keyboard, focus return, cancel/interruption and touch-action boundaries. Don't intercept system back, assistive gestures or normal content scrolling unnecessarily. Native dialog/sheet modality should trap focus, close predictably and restore focus to opener. Never use a gesture alone for destructive actions.

Use CSS Grid/flex/container queries and logical spacing on web; switch from bottom nav to rail or sidebar by available window dimensions, then stack detail panels. Preserve source ordering, text scaling and zoom. Use adaptable cards, content-based breakpoints, no arbitrary tablet-sized desktop UI. Use list/detail patterns for booking, administration and finance. Maintain independent scroll ownership and responsive safe-area padding.

## Platform guidance (official references checked 18 December 2026)

- Apple [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) and [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars): use the navigation layer for glass, prioritize legibility and stable top-level destinations. Prefer system TabView in SwiftUI; [TabBarMinimizeBehavior](https://developer.apple.com/documentation/swiftui/tabbarminimizebehavior) permits onScrollDown on supported iPhones. Check SDK/OS availability before using it; older OSes retain standard tabs. Native Liquid Glass is not a generic CSS dependency.
- Android [Adaptive navigation](https://developer.android.com/develop/adaptive-apps/guides/build-adaptive-navigation): choose NavigationSuiteScaffold/window size classes where compatible, compact bar and wider rail. [Touch target guidance](https://support.google.com/accessibility/android/answer/7101858): aim for 48 dp. Respect actual WindowInsets, gesture navigation, three-button navigation and foldables.
- Expo/React Native: use existing navigator and safe-area-context provider, native scroll events, accessible roles/labels, reduced motion, hit regions and platform back. Prefer built-in/native tabs or compatible maintained free libraries; verify installed versions and device behavior. No compiled native adapter is supplied by this release.
- Web: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA includes focus not obscured, dragging alternatives and minimum target size with exceptions. Aim for 4.5:1 normal text, 3:1 large text and relevant non-text controls. Animation from interactions is AAA; NOVA additionally requires reduced-motion support. Test accessibility in actual context rather than claiming automatic conformance.
- [Web performance](https://web.dev/performance) and [Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds): target p75 LCP <=2.5s, INP <=200ms, CLS <=0.1. Collect real field data when available; do not equate synthetic tests with field results. Measure device-specific blur and scroll costs; simplify material if needed.

## Compliance and release gates

Read existing repository privacy, consumer-protection, legal, PWA, secure signup and production engineering docs. Preserve approved branding and product capabilities, avoid false testimonials, hidden fees, deceptive interactions, unnecessary telemetry and unauthorized SDKs. Confirm privacy policy, terms, refunds, cookie consent, unsubscribe, deletion, accessible forms, lawful age consent and real business details where applicable. Do not copy proprietary screens/assets; use original implementations and verified brand assets only. Inventory dependencies and licenses, keep free tiers, and verify redistribution rights before reuse. No third-party runtime packages are required for the new web primitives.

Run unit, integration and visual/browser tests. Check dark/light, contrast, reduced motion, keyboard, zoom, narrow/wide layouts, iOS and Android safe areas, actual routes, permissions, latency and performance. Mark device/field checks as unverified if not performed. Report phases and update README; never convert a planned check into a pass.

## Working examples

Serve the repository root via Python HTTP server and open examples/adaptive-design/. Try real scroll, resize, keep-expanded, system themes and modal sheet. Use the existing app router for production. Run `node --test tests/adaptive.test.mjs` for state/interaction checks. Web example is not a standalone product, native adapter, production benchmark or PWA.
