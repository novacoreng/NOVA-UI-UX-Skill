# NOVA Modern Visual Design Patterns

Source: six user-supplied visual reference boards. The implementation recommendations below are NOVA engineering guidance, not claims about the referenced products. Do not copy their artwork or branding.

| Pattern | Visual characteristics | Suitable uses | Implementation |
|---|---|---|---|
| Claymorphism | Soft inflated forms, smooth shadows, pastel tones, tactile playful surfaces | Onboarding, lifestyle, education | Rounded surfaces, paired inset and outer shadows, semantic color tokens; keep text and controls crisp |
| Bento UI Layouts | Modular grid cards, varied sizes, clear hierarchy and balanced density | Dashboards, portfolios, feature sections | CSS Grid, responsive column spans, logical DOM order, single-column mobile fallback; avoid fixed heights that clip text |
| Glassmorphism 2.0 | Layered transparency, blur, depth, subtle refraction and motion | Floating navigation, overlays, premium interfaces | Translucent surfaces, backdrop-filter with opaque fallback, restrained borders and highlights; optional Liquid Glass effects only where performant |
| Dark Mode Elevation | Layered dark surfaces, controlled glow, lighting and accent contrast | Premium apps, media, dashboards | Semantic surface elevation tokens, system theme preference and explicit override; verify contrast in all states |
| 3D Soft Realism | Realistic lighting, soft 3D forms, tactile materials and depth | Product showcases, landing pages, onboarding | Prefer optimized licensed images or original assets; lazy-load optional WebGL, cap rendering resolution, provide static fallback |
| Neo-Brutalism | Bold colors, strong outlines, hard shadows and expressive raw layouts | Creative brands, campaigns, editorial | Solid borders, offset shadows, bold typography, clear interaction states; preserve readability and predictable navigation |

## Selection and implementation
- Inspect project purpose, audience, approved brand, existing UI, platform and device constraints. Select a pattern only when it supports the product. Combine styles sparingly with a coherent token system.
- Preserve approved designs unless the user authorizes changes. Do not fabricate product screens, logos or features. Use reference imagery for inspiration, not unlicensed reproduction.
- Build reusable components using the existing stack and semantic design tokens for surfaces, colors, spacing, radius, elevation and motion. Avoid new dependencies unless justified and licensed.
- Test WCAG AA contrast, including text over translucent or moving backgrounds; visible focus, keyboard order, screen-reader semantics, touch targets, zoom and long content. Do not rely on shadow or color alone to communicate state.
- Honor reduced motion, provide opaque/static fallbacks, and avoid continuous animation or expensive blur on low-powered devices. Measure rendering performance on representative mobile hardware where available.
- Respect iOS and Android safe areas, responsive breakpoints, portrait/landscape, light/dark modes and existing PWA behavior.
- Verify actual components and interactions before claiming implementation. Report screenshots or test evidence, limitations and the full phase roadmap. Review README after each phase. Never use the em dash character in project text.

## Design review
Record selected pattern, rationale, token choices, accessibility and performance tradeoffs, fallback behavior, approved design scope and actual test results. Mark untested platforms explicitly.
