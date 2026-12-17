# ARK Phase 6 — Visual & Motion QA Report

- **Target URL:** `http://localhost:4174/` (Production `vite preview`)
- **Refinement Passes:** 2 screenshot-driven passes
- **Console Errors / Page Errors / Failed Requests:** `0` / `0` / `0`

## 1. Targeted Fixes Verified
1. **Hero Composition & 4-Stage Choreography (`Hero.tsx`)**:
   - Verified height-aware first-screen fit at `1440×900` and `1280×720`.
   - Verified 0–15% stable opening, 15–35% vertical mask exit with zero ghost text, 35–75% high-contrast bottom scrim + masked secondary statement (`Thoughtful work, from start to finish.`) with bottom tagline faded out cleanly, and 75–100% seamless handoff to Communication Challenges.
2. **Zero-Flash Image Transitions (`DoubleBufferedImage.tsx`)**:
   - Eliminated `AnimatePresence mode="wait"` blank flashes in `CommunicationChallenges`, `Approach`, `Industries`, and `SelectedWork`.
   - Preloads and decodes incoming WebP frames while keeping the outgoing frame opaque underneath, revealing incoming images via direction-aware `clipPath` masks.
   - Pass 2 caught and fixed a `useEffect` dependency bug (`incomingFrame` in deps) so rapid chapter switches and Selected Work transitions (`01` → `04`) swap imagery reliably every time.
3. **Communication Challenges & Approach (`CommunicationChallenges.tsx`, `Approach.tsx`)**:
   - Tightened vertical rhythm, raised inactive chapter opacity (`lg:opacity-65` / `opacity-60`) for strong legibility, and added a crimson active border indicator.
4. **Selected Work Choreographed Stage (`SelectedWork.tsx`)**:
   - Replaced continuous horizontal card translation with a pinned `60%` visual / `40%` editorial stage on desktop (`min-width: 1024px` and `min-height: 680px`), `01 / 04` progress rail with clickable project indices, and native horizontal swipe on mobile.
   - Visually confirmed all 4 projects (`PHASE6_work_project_01.png` through `04.png`) render unclipped with matching imagery.

## 2. 14-Viewport Responsive Matrix (`overflow: false`, `brokenImgs: 0` on all 14)

| Viewport | Size | Horizontal Overflow | Broken Images |
| --- | --- | --- | --- |
| Desktop XL | `1920 × 1080` | `false` | `0` |
| Desktop | `1600 × 900` | `false` | `0` |
| Desktop Standard | `1440 × 900` | `false` | `0` |
| Laptop | `1366 × 768` | `false` | `0` |
| Laptop Tall | `1280 × 800` | `false` | `0` |
| Laptop Short | `1280 × 720` | `false` | `0` |
| Tablet Landscape | `1024 × 768` | `false` | `0` |
| Tablet Portrait | `768 × 1024` | `false` | `0` |
| Mobile Large | `430 × 932` | `false` | `0` |
| Mobile Android | `412 × 915` | `false` | `0` |
| Mobile Standard | `390 × 844` | `false` | `0` |
| Mobile Compact | `375 × 812` | `false` | `0` |
| Mobile Small | `360 × 800` | `false` | `0` |
| Mobile XS | `320 × 568` | `false` | `0` |

## 3. Interaction & Accessibility Checks
- **CaseStudyDrawer**: Opens and closes via `Escape` cleanly (`caseDrawerOpen: 1`).
- **Resize Inside Animated Section**: `1440×900` → `1280×800` → `1440×900` produced `resizeOverflow: false`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Headline renders immediately visible (`opacity: 1`).
- **Walkthrough Recordings**: `PHASE6_desktop_normal_scroll.webm`, `PHASE6_desktop_slow_scroll.webm`, and `PHASE6_mobile_scroll.webm` saved in `E:\ARK\screenshots\phase6-targeted-final\`.
