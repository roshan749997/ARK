# ARK Phase 7 — Mobile & Desktop Performance Report

- **Build Tooling:** Vite `8.4.4` + TypeScript (`tsc -b`)
- **Build Time:** `497 ms`
- **Main Entry JS:** `301.43 kB` (`87.80 kB` gzip)
- **CSS Bundle:** `48.02 kB` (`8.66 kB` gzip)

## Measured Runtime Scroll Performance (Playwright Chromium `requestAnimationFrame` Trace)
- **Mobile (`390×844`):**
  - `totalFrames`: `410`
  - `avgFrameMs`: `16.66 ms`
  - `p95FrameMs`: `16.70 ms`
  - `estimatedFps`: `60.0`
  - `slowFramesOver33ms`: `0`
- **Recording Frame Rate:** Playwright `recordVideo` WebM capture (~25–30 fps encoder cadence; runtime `rAF` loop measured separately at `16.66 ms` avg).

## Video Evidence Saved (`E:\ARK\screenshots\phase7-mobile-motion\`)
- `PHASE7_mobile_complete_walkthrough.webm`
- `PHASE7_mobile_slow_scroll.webm`
- `PHASE7_mobile_hero_animation.webm`
- `PHASE7_mobile_challenges_animation.webm`
- `PHASE7_mobile_approach_animation.webm`
- `PHASE7_mobile_services_interaction.webm`
- `PHASE7_mobile_industries_interaction.webm`
- `PHASE7_mobile_portfolio_interaction.webm`
- `PHASE7_mobile_menu_animation.webm`
- `PHASE7_desktop_regression.webm`
