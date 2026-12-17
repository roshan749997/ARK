# ARK Phase 6 — Performance & Bundle Report

- **Baseline Commit:** `2535999` (`phase6-baseline`)
- **Build Tooling:** Vite `8.4.4` + TypeScript (`tsc -b`)
- **Preview Verification URL:** `http://localhost:4174/`

## 1. JavaScript Bundle Optimization (Before vs. After)

| Metric | Phase 5 Baseline (`2535999`) | Phase 6 Optimized | Delta |
| --- | --- | --- | --- |
| Main App Entry JS | `637.96 kB` (`207.45 kB` gzip) | `295.57 kB` (`86.78 kB` gzip) | **-53.7% raw / -58.2% gzip** |
| CSS Bundle | `45.87 kB` (`8.39 kB` gzip) | `46.76 kB` (`8.54 kB` gzip) | `+0.89 kB` |
| Chunk Size Warnings | 1 (`> 500 kB` warning) | **0 warnings** | Resolved |
| Build Duration | `729 ms` | `613 ms` | Faster |

### Code-Splitting Breakdown (`dist/assets/`)
- `index-CFMeeIft.js`: `295.57 kB` (`86.78 kB` gzip)
- `vendor-motion-D5CUHQTU.js`: `184.06 kB` (`64.34 kB` gzip)
- `vendor-scroll-sc8FKyZf.js`: `136.35 kB` (`50.70 kB` gzip)
- `vendor-icons-08B6WsFJ.js`: `12.93 kB` (`5.17 kB` gzip)
- `ScopeBuilderDrawer-B_El2xqi.js` *(lazy on open)*: `6.90 kB` (`2.28 kB` gzip)
- `CaseStudyDrawer-BDMxu37w.js` *(lazy on open)*: `4.56 kB` (`1.52 kB` gzip)
- `MotionPrimitives-CPHhsCv7.js`: `2.52 kB` (`1.13 kB` gzip)
- `rolldown-runtime-Dl_DZoUm.js`: `0.59 kB` (`0.35 kB` gzip)

## 2. Image Asset Optimization (`public/images/*.webp`)
Converted all 26 JPEG assets to WebP (`sharp`, quality `84`) and added responsive `<link rel="preload" as="image">` tags for desktop and mobile hero imagery in `index.html`:
- `hero-editorial.jpg` (`589 KB`) → `hero-editorial.webp` (`59 KB`) — **90% reduction**
- `hero-mobile.jpg` (`1603 KB`) → `hero-mobile.webp` (`114 KB`) — **93% reduction**
- `about-documentary.jpg` (`566 KB`) → `about-documentary.webp` (`65 KB`)
- `approach-03.jpg` (`516 KB`) → `approach-03.webp` (`47 KB`)
- `approach-04.jpg` (`490 KB`) → `approach-04.webp` (`50 KB`)
- `ind-enterprise.jpg` (`719 KB`) → `ind-enterprise.webp` (`136 KB`)
- `ind-mobility.jpg` (`803 KB`) → `ind-mobility.webp` (`130 KB`)

## 3. Runtime & Scroll Architecture
- **Page Load (`networkidle` at `1440×900`):** `903 ms`
- **Single Coordinated Loop:** `Lenis` (`lerp: 0.09`, desktop wheel only) synchronized with `gsap.ticker` and `ScrollTrigger.update`; native touch scrolling preserved on mobile.
- **Zero-Flash Image Preloading:** `DoubleBufferedImage` preloads and decodes (`img.decode()`) chapter/project images before revealing the incoming layer, eliminating layout shifts and blank frames.
