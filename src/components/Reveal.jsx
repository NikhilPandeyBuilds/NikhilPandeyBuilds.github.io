import React, { useEffect, useRef, useState } from 'react';

/**
 * Reveal — Editorial Scroll-Reveal Wrapper
 * Uses IntersectionObserver (threshold: 0.08, rootMargin: '0px 0px -40px 0px'),
 * triggers once per element, falls back to visible if IntersectionObserver is missing,
 * and disables transitions cleanly under prefers-reduced-motion.
 */
export const Reveal = ({ children, delay = 0, className = '', style = {} }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);

    // Safety fallback so nothing can remain invisible on short viewports or async paints
    const safetyTimer = setTimeout(() => {
      setVisible(true);
      observer.disconnect();
    }, 1800);

    return () => {
      clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-revealed' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
};

export default Reveal;
