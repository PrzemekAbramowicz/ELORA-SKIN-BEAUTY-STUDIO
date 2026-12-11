'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

export function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scroll: Lenis | undefined

    function syncPreference() {
      scroll?.destroy()
      scroll = preference.matches ? undefined : new Lenis({
        autoRaf: true,
        lerp: .085,
        wheelMultiplier: .78,
        syncTouch: false,
        stopInertiaOnNavigate: true,
        easing: progress => 1 - (1 - progress) ** 2,
        virtualScroll: ({ deltaY, event }) => {
          if (!scroll || event.type !== 'wheel' || event.ctrlKey || !deltaY) return true

          const gallery = document.querySelector<HTMLElement>('.gallery-shell')
          const stage = gallery?.querySelector<HTMLElement>('.kinetic-gallery')
          let crossesGallery = false
          if (gallery && stage && getComputedStyle(stage).position === 'sticky') {
            const { top, bottom } = gallery.getBoundingClientRect()
            const target = scroll.targetScroll - scroll.actualScroll + deltaY
            // Keep the same wheel easing as the gallery gives way to vertical scrolling.
            crossesGallery = top <= Math.max(0, target) &&
              bottom - stage.getBoundingClientRect().height + window.innerHeight * .25 >= Math.min(0, target)
          }

          // Finish the wheel animation before rounding can leave isolated pixel steps.
          scroll.options.duration = crossesGallery ? .32 : undefined
          return true
        },
      })
    }

    syncPreference()
    preference.addEventListener('change', syncPreference)
    return () => {
      preference.removeEventListener('change', syncPreference)
      scroll?.destroy()
    }
  }, [])

  return null
}
