import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Prevent mobile browser address-bar show/hide from resetting ScrollTrigger progress
ScrollTrigger.config({
  ignoreMobileResize: true,
});

/**
 * Initializes a single coordinated scroll loop synchronizing Lenis (desktop wheel) and GSAP ScrollTrigger.
 * On touch devices, preserves native mobile momentum scrolling while keeping ScrollTrigger active and synced.
 */
export function initCoordinatedScroll(): () => void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  let lastWidth = window.innerWidth;
  const onResize = () => {
    // Only refresh on meaningful width/orientation changes, ignoring mobile URL-bar height jitter
    if (Math.abs(window.innerWidth - lastWidth) > 2) {
      lastWidth = window.innerWidth;
      ScrollTrigger.refresh();
    }
  };
  const onLoad = () => ScrollTrigger.refresh();

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('load', onLoad, { passive: true });

  if (prefersReduced || isTouch) {
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onLoad);
    };
  }

  const lenis = new Lenis({
    lerp: 0.09,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    anchors: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    window.removeEventListener('resize', onResize);
    window.removeEventListener('load', onLoad);
    gsap.ticker.remove(tick);
    lenis.off('scroll', ScrollTrigger.update);
    lenis.destroy();
  };
}

export { gsap, ScrollTrigger, useGSAP };
