'use client'

import { useEffect, useRef } from 'react'

// Scroll progress bar. Updates the DOM directly inside requestAnimationFrame
// (GPU-composited transform, no React re-render per scroll event) so it stays
// smooth on low-end Android phones in the Facebook in-app browser.
export function ReadingBar() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = barRef.current
      if (!el) return
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0
      el.style.transform = `scaleX(${progress})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      id="reading-bar"
      ref={barRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '3px',
        background: 'var(--accent-gold)',
        zIndex: 9999,
        transform: 'scaleX(0)',
        transformOrigin: '0 50%',
        willChange: 'transform',
        pointerEvents: 'none',
      }}
    />
  )
}
