# ARK Mobile Animations — Root-Cause Audit

## 1. Source-Code & Runtime Findings
1. **Mobile Address-Bar Resize Reset (`src/lib/scrollEngine.ts`)**:
   - When `isTouch` (`pointer: coarse`) was true, `initCoordinatedScroll()` skipped Lenis (good) **without** setting `ScrollTrigger.config({ ignoreMobileResize: true })` and without filtering `resize` events to width-only changes.
   - On real mobile browsers (iOS Safari / Android Chrome), scrolling collapses/expands the URL bar, firing `resize` on `innerHeight` (`dvh`) and causing GSAP `ScrollTrigger` to recalculate and stall mid-scroll.
2. **Compressed Mobile Hero Scroll Span (`src/components/sections/Hero.tsx`)**:
   - The mobile Hero track was `148dvh`, yielding only `405px` of scroll travel on `390×844` (`1249 - 844 = 405px`). A single natural thumb swipe (`400–600px`) blew past all 4 Hero stages at once, making the Hero feel static on a real phone.
   - Expanding the mobile track to `210dvh` (`928px` of scroll travel) allows all 4 stages (headline vertical mask exit, full-bleed `350px -> 390px` / `16px -> 0px` radius expansion, internal zoom, secondary statement reveal) to unfold clearly under normal thumb swipes.
3. **StrictMode & Late-Image Refresh Sync (`src/lib/scrollEngine.ts`)**:
   - Added `requestAnimationFrame(() => ScrollTrigger.refresh())` and `window.addEventListener('load', ...)` + width-only `resize` refresh so all `14` active mobile ScrollTriggers stay calibrated across orientation changes and deep-scroll refreshes.
