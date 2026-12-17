import { useEffect, useState } from 'react';
import { ScrollTrigger } from '../../lib/scrollEngine';

interface DebugState {
  width: number;
  height: number;
  mode: string;
  reduced: boolean;
  triggerCount: number;
  activeScene: string;
  sceneProgress: number;
  scrollY: number;
  fps: number;
}

/**
 * Development-only runtime motion diagnostics overlay (?motionDebug=1).
 * Never rendered in production builds unless DEV is true.
 */
export function MotionDebugOverlay() {
  const [enabled] = useState(() => {
    if (!import.meta.env.DEV || typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('motionDebug') === '1';
  });

  const [state, setState] = useState<DebugState>({
    width: 0,
    height: 0,
    mode: 'mobile-native',
    reduced: false,
    triggerCount: 0,
    activeScene: 'home',
    sceneProgress: 0,
    scrollY: 0,
    fps: 60,
  });

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let last = performance.now();
    let frameCount = 0;
    let fpsAcc = 60;

    const update = (now: number) => {
      const dt = now - last;
      last = now;
      frameCount++;
      if (dt > 0 && frameCount % 6 === 0) {
        fpsAcc = Math.round(1000 / dt);
      }

      const triggers = ScrollTrigger.getAll();
      let active = 'home';
      let prog = 0;
      for (const t of triggers) {
        if (t.isActive) {
          const el = t.trigger as HTMLElement | null;
          active = el?.id || el?.closest('section')?.id || 'scene';
          prog = Math.round(t.progress * 100);
        }
      }

      setState({
        width: window.innerWidth,
        height: window.innerHeight,
        mode: window.innerWidth >= 1024 ? 'desktop-lenis+gsap' : 'mobile-native+gsap',
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        triggerCount: triggers.length,
        activeScene: active,
        sceneProgress: prog,
        scrollY: Math.round(window.scrollY),
        fps: fpsAcc,
      });

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      data-testid="motion-debug-overlay"
      className="fixed bottom-3 left-3 right-3 sm:right-auto sm:w-72 z-[200] rounded-xl bg-[#191A1A]/92 text-[#FCFBF8] border border-[#C70B3E]/60 p-3 font-mono text-[10px] leading-relaxed shadow-xl pointer-events-none"
    >
      <div className="flex items-center justify-between text-[#C70B3E] font-bold mb-1">
        <span>ARK MOTION DEBUG</span>
        <span>{state.fps} FPS</span>
      </div>
      <div className="grid grid-cols-2 gap-x-2">
        <span>Viewport: {state.width}×{state.height}</span>
        <span>ScrollY: {state.scrollY}px</span>
        <span>Mode: {state.mode}</span>
        <span>Reduced: {String(state.reduced)}</span>
        <span>Triggers: {state.triggerCount}</span>
        <span>Scene: #{state.activeScene} ({state.sceneProgress}%)</span>
      </div>
    </div>
  );
}
