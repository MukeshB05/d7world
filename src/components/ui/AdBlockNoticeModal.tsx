'use client';

import { useEffect, useState } from 'react';

const DISMISS_KEY = 'adblockNoticeDismissed';

// Replacement for a component that was missing from the project.
// Detects a common ad-blocker "bait" element being hidden and shows a
// one-time, dismissible notice.
export function AdBlockNoticeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      /* ignore */
    }

    const bait = document.createElement('div');
    bait.className = 'adsbox ad-banner';
    bait.style.cssText = 'position:absolute;left:-9999px;height:10px;width:10px;';
    document.body.appendChild(bait);

    const timer = setTimeout(() => {
      const blocked =
        bait.offsetHeight === 0 || getComputedStyle(bait).display === 'none';
      if (blocked) setOpen(true);
      bait.remove();
    }, 300);

    return () => {
      clearTimeout(timer);
      bait.remove();
    };
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="adblock-title"
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4"
    >
      <div className="max-w-md rounded-2xl border border-white/10 bg-surface-light p-6 text-center">
        <h2 id="adblock-title" className="mb-2 text-xl font-bold text-white">
          Ad blocker detected
        </h2>
        <p className="mb-5 text-sm text-white/60">
          Some features, such as embedded players, may not work correctly while
          an ad blocker is active.
        </p>
        <button
          onClick={close}
          className="rounded-xl bg-primary px-6 py-2 font-medium text-white transition-colors hover:bg-primary-dark"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
