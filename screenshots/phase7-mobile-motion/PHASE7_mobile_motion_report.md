# ARK Phase 7 — Mobile Motion Architecture & Acceptance Report

- **Baseline Commit:** `a2f1ff4` (`phase7-baseline`)
- **Target URL:** `http://localhost:4177/`
- **Console / Page / Network Errors:** `0` / `0` / `0`

## 1. Root-Cause Audit (Why Mobile Previously Felt Static)
1. `Hero.tsx`: GSAP 4-stage timeline and sticky container were restricted to `(min-width: 1024px) and (min-height: 680px)`; mobile had only a 5% parallax shift.
2. `CommunicationChallenges.tsx`: Sticky `DoubleBufferedImage` and chapter counter were hidden below `lg:` (`hidden lg:block`), leaving 3 static stacked images on mobile.
3. `AboutArk.tsx`: GSAP foreground/background depth parallax ran only on `(min-width: 1024px)`.
4. `Approach.tsx`: Mobile rendered a static click-to-open accordion instead of scroll-driven progression.
5. `Services.tsx`, `Industries.tsx`, `WhyArk.tsx`, `SelectedWork.tsx`, `ContactCTA.tsx`: Mobile lacked shared layout markers, sticky double-buffered sector previews, staggered stats entrances, and interactive index/swipe choreography.

## 2. Mobile Motion Architecture Implemented
- **Reusable Mobile Motion Primitives ([MobileMotion.tsx](file:///e:/ARK/src/components/motion/MobileMotion.tsx))**: `MobileImageReveal`, `MobileScrollProgress`, `MobileChapterIndicator`, and `MobileSectionReveal`.
- **4-Stage Mobile Cinematic Hero (`Hero.tsx`)**: Dedicated GSAP `matchMedia('(max-width: 1023px) and (min-height: 680px)')` timeline with vertical mask exit (`h1Opacity: 1 -> 0`), portrait expansion (`467px -> 625px`), secondary statement reveal, and clean reverse scroll (`reverseHeroOpacity: "1"`).
- **Scroll-Driven Mobile Chapters (`CommunicationChallenges.tsx`, `Approach.tsx`)**: Sticky mobile stage (`top-[72px]`) with `MobileChapterIndicator`, `MobileScrollProgress`, and zero-flash `DoubleBufferedImage`. Verified `Approach` progresses `01 -> 02 -> 03 -> 04` automatically on scroll without tapping.
- **Interactive Mobile Services, Industries, Portfolio & Closing (`Services.tsx`, `Industries.tsx`, `WhyArk.tsx`, `SelectedWork.tsx`, `ContactCTA.tsx`)**: Shared `layoutId` active service bar + `MobileImageReveal`, sticky `DoubleBufferedImage` sector preview, staggered stats reveals, touch-swipe + index-button mobile portfolio stage, and `prefers-reduced-motion: reduce` fallback (`rmH1Opacity: "1"`).

## 3. 11-Viewport Responsive & Acceptance Matrix (`overflow: false`, `brokenImgs: 0` on all 11)
Verified at: `320×568`, `360×800`, `375×812`, `390×844`, `393×852`, `412×915`, `430×932`, `768×1024`, `1024×768`, `1440×900`, and `1920×1080`.
