import { useState, useEffect } from 'react';

// In-app browsers (Messenger, Instagram, TikTok) resize the page every time their
// bars show or hide, so svh units make the layout jump while scrolling. This
// measures the height once and holds it.
export function useStableViewportHeight() {
  const [height, setHeight] = useState(() => window.innerHeight);

  useEffect(() => {
    let width = window.innerWidth;
    let locked = window.innerHeight;
    // Some webviews report a wrong height while they are still sliding open
    let settling = true;
    const timers = [];

    const lock = () => {
      width = window.innerWidth;
      locked = window.innerHeight;
      setHeight(locked);
    };
    const onResize = () => {
      if (window.innerWidth !== width) {
        // Rotation: measure now and again once the new size has settled
        lock();
        timers.push(setTimeout(lock, 300));
      } else if (settling || window.innerHeight > locked * 1.2) {
        // A much taller window means a half-height sheet was expanded
        lock();
      }
    };

    window.addEventListener('resize', onResize);
    timers.push(setTimeout(() => { lock(); settling = false; }, 800));
    return () => {
      window.removeEventListener('resize', onResize);
      timers.forEach(clearTimeout);
    };
  }, []);

  return height;
}
