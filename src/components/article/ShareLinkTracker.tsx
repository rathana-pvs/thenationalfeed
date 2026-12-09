'use client'

import { useEffect } from 'react'

// Counts a click on a tracked share link (/article/<key>/<slug>).
// Runs in the reader's browser so the article HTML itself can be cached at the
// edge (Cloudflare) — a server-side count would be skipped on every cache hit.
export function ShareLinkTracker({ trackingKey }: { trackingKey: string }) {
  useEffect(() => {
    if (!trackingKey) return

    // Count once per browser tab session, so reloads / back-navigation don't inflate clicks
    const storageKey = `tnf_share_${trackingKey}`
    try {
      if (sessionStorage.getItem(storageKey)) return
      sessionStorage.setItem(storageKey, '1')
    } catch {}

    fetch(`/api/track-share-link?key=${encodeURIComponent(trackingKey)}`, {
      method: 'GET',
      cache: 'no-store',
      keepalive: true,
    }).catch(() => {})
  }, [trackingKey])

  return null
}
