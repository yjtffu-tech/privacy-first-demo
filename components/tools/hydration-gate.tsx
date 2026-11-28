'use client'

import { useEffect, useState } from 'react'

/**
 * Covers the tool until React has hydrated.
 *
 * Before hydration the file input exists but has no change handler, so a drop or
 * a file pick is silently discarded. The gate does three things:
 *  - blocks pointer interaction with the tool area (aria-busy while it lasts),
 *  - swallows dragover/drop at the window level so the browser cannot navigate
 *    away to the dropped file, which is what happens without a handler,
 *  - removes itself after hydration, and fades out on a CSS timer if the JS
 *    bundle never arrives, so a failed load cannot leave the page covered.
 *
 * The drag guard has to be inline: it must be active before the client bundle
 * finishes loading, which is exactly the window it protects. React only signals
 * when to detach it.
 */
const DRAG_GUARD = `(function(){var b=function(e){e.preventDefault();e.stopPropagation()};window.addEventListener('dragover',b,true);window.addEventListener('drop',b,true);window.addEventListener('hydration:ready',function(){window.removeEventListener('dragover',b,true);window.removeEventListener('drop',b,true)},{once:true})})()`

export function HydrationGate() {
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(true)
    window.dispatchEvent(new Event('hydration:ready'))
  }, [])

  if (hydrated) return null

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DRAG_GUARD }} />
      <div
        data-hydration-gate
        aria-busy="true"
        aria-live="polite"
        className="hydration-gate fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-sm"
      >
        <div className="rounded-lg border bg-card px-4 py-3 text-sm text-muted-foreground shadow-sm">
          Loading the tool…
        </div>
      </div>
    </>
  )
}
