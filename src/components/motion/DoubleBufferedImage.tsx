import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from './MotionPrimitives';

interface DoubleBufferedImageProps {
  src: string;
  alt: string;
  /** +1 = forward (scroll down / next), -1 = reverse (scroll up / prev) */
  direction?: number;
  className?: string;
  imgClassName?: string;
  preloadSrcs?: string[];
}

/**
 * Zero-flash double-buffered image transition.
 * Keeps the outgoing frame fully visible underneath while preloading & decoding the incoming frame,
 * then reveals the incoming layer via a direction-aware clip-path mask.
 * Safely handles rapid back-and-forth transitions (e.g. A -> B -> A) without getting out of sync.
 */
export function DoubleBufferedImage({
  src,
  alt,
  direction = 1,
  className = '',
  imgClassName = 'object-cover',
  preloadSrcs,
}: DoubleBufferedImageProps) {
  const reduced = useReducedMotion();
  const [baseFrame, setBaseFrame] = useState({ src, alt });
  const [incomingFrame, setIncomingFrame] = useState<{
    src: string;
    alt: string;
    dir: number;
    key: number;
  } | null>(null);

  const baseSrcRef = useRef(src);
  const tokenRef = useRef(0);
  const transitionIdRef = useRef(0);

  // Warm browser cache for sibling chapter images
  useEffect(() => {
    if (!preloadSrcs || preloadSrcs.length === 0) return;
    const loaders = preloadSrcs.map((s) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = s;
      return img;
    });
    return () => {
      loaders.length = 0;
    };
  }, [preloadSrcs]);

  useEffect(() => {
    const currentToken = ++tokenRef.current;

    // If user rapidly scrolled back to the already-visible base image, cancel any incoming overlay
    if (src === baseSrcRef.current) {
      setIncomingFrame(null);
      return;
    }

    let cancelled = false;
    const loader = new Image();
    loader.decoding = 'async';
    loader.src = src;

    const commitIncoming = () => {
      if (cancelled || currentToken !== tokenRef.current) return;
      if (reduced) {
        baseSrcRef.current = src;
        setBaseFrame({ src, alt });
        setIncomingFrame(null);
        return;
      }
      const nextKey = ++transitionIdRef.current;
      setIncomingFrame({ src, alt, dir: direction >= 0 ? 1 : -1, key: nextKey });
    };

    const handleReady = () => {
      if (typeof loader.decode === 'function') {
        loader
          .decode()
          .then(commitIncoming)
          .catch(() => {
            if (loader.naturalWidth > 0) commitIncoming();
          });
      } else {
        commitIncoming();
      }
    };

    if (loader.complete && loader.naturalWidth > 0) {
      commitIncoming();
    } else {
      loader.onload = handleReady;
      loader.onerror = () => {
        if (!cancelled && currentToken === tokenRef.current) {
          setIncomingFrame(null);
        }
      };
    }

    return () => {
      cancelled = true;
      loader.onload = null;
      loader.onerror = null;
    };
  }, [src, alt, direction, reduced]);

  const initialClip =
    incomingFrame && incomingFrame.dir >= 0
      ? 'inset(100% 0% 0% 0%)'
      : 'inset(0% 0% 100% 0%)';

  return (
    <div className={`relative overflow-hidden bg-[#191A1A]/10 ${className}`}>
      {/* Outgoing / Base Layer — always opaque, never unmounts until incoming completes */}
      <img
        src={baseFrame.src}
        alt={baseFrame.alt}
        decoding="async"
        className={`absolute inset-0 w-full h-full ${imgClassName}`}
      />

      {/* Incoming Layer — preloaded & decoded, revealed over base via directional mask */}
      {incomingFrame && (
        <motion.img
          key={incomingFrame.key}
          src={incomingFrame.src}
          alt={incomingFrame.alt}
          decoding="async"
          initial={{ clipPath: initialClip, scale: 1.03 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          onAnimationComplete={() => {
            // Only promote if this incoming frame is still the latest requested src
            if (incomingFrame.src === src) {
              baseSrcRef.current = incomingFrame.src;
              setBaseFrame({ src: incomingFrame.src, alt: incomingFrame.alt });
            }
            setIncomingFrame((curr) => (curr && curr.key === incomingFrame.key ? null : curr));
          }}
          className={`absolute inset-0 z-10 w-full h-full will-change-transform ${imgClassName}`}
        />
      )}
    </div>
  );
}
