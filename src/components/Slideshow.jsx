import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { MdClose, MdFullscreen } from 'react-icons/md';
import { Dialog, DialogPortal, DialogTitle } from './ui/dialog';

const INTERVAL_MS = 2000;
const SWIPE_PX = 40;
const MAX_ZOOM = 4;
const DOUBLE_TAP_MS = 300;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const touchDist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

// Auto-advancing gallery. Fills its parent, which must be positioned and sized.
// Pauses while hovered or held, supports swipe on touch, and stays still for
// visitors who prefer reduced motion. Clicking a slide opens it full screen.
// Give it a `key` per project to restart.
const Slideshow = ({ images, alt, useContain = false, noun = 'screenshot' }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const touchStart = useRef(null);
  // Full screen pinch zoom: scale plus pan offset, reset whenever the slide changes or the viewer closes
  const [zoomState, setZoomState] = useState({ s: 1, x: 0, y: 0, k: '' });
  const gesture = useRef(null);
  const lastTap = useRef(0);
  const lastTouch = useRef(0);
  const [smooth, setSmooth] = useState(false);
  const count = images.length;

  // Restarts on every index change, so picking a dot gives that slide a full turn
  useEffect(() => {
    if (count <= 1 || paused || expanded || reduceMotion) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, count, paused, expanded, reduceMotion]);

  // Preload the next slide so the crossfade never shows a blank frame
  useEffect(() => {
    if (count <= 1) return;
    const img = new Image();
    img.src = images[(index + 1) % count];
  }, [index, images, count]);

  // Tagged with the slide and viewer state it belongs to, so it falls back to 1x on its own when either changes
  const zoomKey = `${index}:${expanded}`;
  const zoom = zoomState.k === zoomKey ? zoomState : { s: 1, x: 0, y: 0, k: zoomKey };
  const setZoom = (next) => setZoomState((prev) => {
    const cur = prev.k === zoomKey ? prev : { s: 1, x: 0, y: 0, k: zoomKey };
    return { ...(typeof next === 'function' ? next(cur) : next), k: zoomKey };
  });

  const step = (delta) => setIndex((i) => (i + delta + count) % count);

  const panLimit = (s) => ({ x: (window.innerWidth * (s - 1)) / 2, y: (window.innerHeight * (s - 1)) / 2 });

  const viewerTouchStart = (e) => {
    lastTouch.current = Date.now();
    const t = e.touches;
    if (t.length === 2) {
      setSmooth(false);
      gesture.current = { mode: 'pinch', d0: touchDist(t), s0: zoom.s, x0: zoom.x, y0: zoom.y };
    } else if (t.length === 1) {
      const now = Date.now();
      setSmooth(false);
      if (now - lastTap.current < DOUBLE_TAP_MS) {
        lastTap.current = 0;
        gesture.current = { mode: 'none' };
        setSmooth(true);
        setZoom((z) => (z.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }));
        return;
      }
      lastTap.current = now;
      gesture.current = zoom.s > 1
        ? { mode: 'pan', sx: t[0].clientX, sy: t[0].clientY, x0: zoom.x, y0: zoom.y }
        : { mode: 'swipe', sx: t[0].clientX, sy: t[0].clientY };
    }
  };

  const viewerTouchMove = (e) => {
    const g = gesture.current;
    if (!g) return;
    const t = e.touches;
    if (g.mode === 'pinch' && t.length === 2) {
      const s = clamp((g.s0 * touchDist(t)) / g.d0, 1, MAX_ZOOM);
      const lim = panLimit(s);
      setZoom({ s, x: clamp(g.x0, -lim.x, lim.x), y: clamp(g.y0, -lim.y, lim.y) });
    } else if (g.mode === 'pan' && t.length === 1) {
      const lim = panLimit(zoom.s);
      setZoom((z) => ({ ...z, x: clamp(g.x0 + t[0].clientX - g.sx, -lim.x, lim.x), y: clamp(g.y0 + t[0].clientY - g.sy, -lim.y, lim.y) }));
    }
  };

  const viewerTouchEnd = (e) => {
    const g = gesture.current;
    if (g?.mode === 'pinch') {
      if (e.touches.length < 2) { gesture.current = null; setSmooth(true); setZoom((z) => (z.s < 1.05 ? { s: 1, x: 0, y: 0 } : z)); }
      return;
    }
    gesture.current = null;
    if (g?.mode !== 'swipe' || count <= 1) return;
    const dx = e.changedTouches[0].clientX - g.sx;
    const dy = e.changedTouches[0].clientY - g.sy;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
    step(dx < 0 ? 1 : -1);
  };

  const handleTouchStart = (e) => {
    setPaused(true);
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e) => {
    setPaused(false);
    if (!touchStart.current || count <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
    step(dx < 0 ? 1 : -1);
  };

  const handleExpandedChange = (open) => {
    setExpanded(open);
    if (!open) setPaused(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  if (!count) return null;

  const dots = count > 1 && (
    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10 px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm">
      {images.map((src, i) => (
        <button
          key={src}
          onClick={() => setIndex(i)}
          aria-label={`Show screenshot ${i + 1}`}
          aria-current={i === index}
          className={`rounded-full transition-all duration-200 ${i === index ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'}`}
        />
      ))}
    </div>
  );

  return (
    <>
    <div
      className="absolute inset-0 touch-pan-y"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={images[index]}
          src={images[index]}
          alt={count > 1 ? `${alt} ${noun} ${index + 1}` : alt}
          className={`absolute inset-0 w-full h-full ${useContain ? 'object-contain' : 'object-cover object-top'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      </AnimatePresence>

      <button
        onClick={() => setExpanded(true)}
        aria-label={`View ${noun} full screen`}
        className="absolute inset-0 w-full h-full cursor-zoom-in"
      >
        <span className="absolute top-2 left-2 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
          <MdFullscreen className="w-4 h-4" />
        </span>
      </button>

      {dots}
    </div>

    {/* Kept outside the wrapper above so its touch events do not bubble into it */}
    <Dialog open={expanded} onOpenChange={handleExpandedChange}>
      <DialogPortal>
        <DialogPrimitive.Popup
          className="fixed inset-0 z-[60] bg-black/95 outline-none touch-none overflow-hidden"
          onKeyDown={handleKeyDown}
          onTouchStart={viewerTouchStart}
          onTouchMove={viewerTouchMove}
          onTouchEnd={viewerTouchEnd}
          onTouchCancel={() => { gesture.current = null; }}
        >
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <img
            src={images[index]}
            alt={count > 1 ? `${alt} ${noun} ${index + 1}` : alt}
            onClick={(e) => e.nativeEvent.pointerType === 'mouse' && zoom.s === 1 && step(1)}
            onDoubleClick={() => Date.now() - lastTouch.current > 800 && setZoom((z) => (z.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }))}
            draggable={false}
            style={{ transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.s})`, transition: smooth ? 'transform 0.2s ease-out' : 'none' }}
            className="w-full h-full object-contain px-2 py-12 select-none"
          />
          {count > 1 && (
            <span className="absolute top-4 left-4 text-xs font-medium text-white/70">
              {index + 1} / {count}
            </span>
          )}
          <DialogPrimitive.Close
            aria-label="Close full screen"
            className="absolute top-2 right-2 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white"
          >
            <MdClose className="w-5 h-5" />
          </DialogPrimitive.Close>
          {dots}
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
    </>
  );
};

export default Slideshow;
