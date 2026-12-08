'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const SPLASH_DURATION = 6000;

// Children are always rendered (so server-rendered content is kept for SEO and
// first paint); the intro plays as a full-screen overlay on top of them.
export function SplashProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showSplash, setShowSplash] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    try {
      if (pathname === '/' && !sessionStorage.getItem('introPlayed')) {
        setShowSplash(true);
      }
    } catch {
      /* storage unavailable */
    }
    // Only decide once, on first mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!showSplash) return;

    const fadeTimer = setTimeout(() => setIsFading(true), SPLASH_DURATION - 1000);
    const hideTimer = setTimeout(() => {
      setShowSplash(false);
      setIsFading(false);
      try {
        sessionStorage.setItem('introPlayed', 'true');
      } catch {
        /* ignore */
      }
    }, SPLASH_DURATION);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [showSplash]);

  return (
    <>
      <style jsx global>{`
        @keyframes splashFadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        .splash-fade-out {
          animation: splashFadeOut 1s ease-in-out forwards;
        }
      `}</style>

      {showSplash && (
        <div
          className={`fixed inset-0 w-screen h-screen bg-black z-[9999999] ${
            isFading ? 'splash-fade-out' : ''
          }`}
        >
          <iframe
            src="/intro/index.html"
            className="w-full h-full border-0"
            title="Dreamly7 Intro"
            allow="autoplay"
          />
        </div>
      )}

      {children}
    </>
  );
}
