import { useState, useEffect } from 'react';

const ROTATED_CACHE = new Map();

export function resolveAssetSrc(s) {
  if (!s) return undefined;
  if (
    s.startsWith('http://') ||
    s.startsWith('https://') ||
    s.startsWith('data:') ||
    s.startsWith('blob:') ||
    s.startsWith('/')
  ) {
    return s.startsWith('data:') || s.startsWith('blob:') ? s : encodeURI(s);
  }
  return '/' + encodeURI(s);
}

/**
 * Rotates a sideways scan in-memory via an offscreen canvas so that all layout
 * modes (auto-ratio, cover, contain, collage, lightbox) receive an upright image
 * with true landscape naturalWidth/naturalHeight, without modifying source files.
 */
export function useRotatedImage(rawSrc, rotate = 0) {
  const resolved = resolveAssetSrc(rawSrc);
  const cacheKey = resolved && rotate ? `${resolved}::${rotate}` : null;

  const [state, setState] = useState(() => {
    if (!cacheKey) return { src: resolved, pendingRotation: 0 };
    if (ROTATED_CACHE.has(cacheKey)) {
      return { src: ROTATED_CACHE.get(cacheKey), pendingRotation: 0 };
    }
    return { src: resolved, pendingRotation: rotate };
  });

  useEffect(() => {
    if (!cacheKey || !resolved || !rotate) {
      setState({ src: resolved, pendingRotation: 0 });
      return;
    }
    if (ROTATED_CACHE.has(cacheKey)) {
      setState({ src: ROTATED_CACHE.get(cacheKey), pendingRotation: 0 });
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const angle = ((rotate % 360) + 360) % 360;
        const swap = angle === 90 || angle === 270;
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement('canvas');
        canvas.width = swap ? h : w;
        canvas.height = swap ? w : h;
        const ctx = canvas.getContext('2d');
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((rotate * Math.PI) / 180);
        ctx.drawImage(img, -w / 2, -h / 2);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        ROTATED_CACHE.set(cacheKey, dataUrl);
        if (!cancelled) {
          setState({ src: dataUrl, pendingRotation: 0 });
        }
      } catch {
        // Fallback to CSS rotation if canvas is tainted
        if (!cancelled) {
          setState({ src: resolved, pendingRotation: rotate });
        }
      }
    };
    img.onerror = () => {
      if (!cancelled) {
        setState({ src: resolved, pendingRotation: rotate });
      }
    };
    img.src = resolved;

    return () => {
      cancelled = true;
    };
  }, [cacheKey, resolved, rotate]);

  return state;
}

