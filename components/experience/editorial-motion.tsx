'use client'

import { useEffect } from 'react'

export function EditorialMotion() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>('.skin-manifesto')
    if (!section) return
    let cancelled = false
    let cleanup = () => {}
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const media = gsap.matchMedia()
      media.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 90%', end: 'bottom 28%', scrub: true } })
          .fromTo('.skin-photo img', { yPercent: -2, scale: 1.07 }, { yPercent: 2, scale: 1.05, ease: 'none' }, 0)
          .fromTo('.manifesto-line > span', { yPercent: 42 }, { yPercent: 0, duration: .15, stagger: .02, ease: 'power2.out' }, 0)
      }, section)
      cleanup = () => media.revert()
    }).catch(() => { /* The photograph and typography remain visible. */ })
    return () => { cancelled = true; cleanup() }
  }, [])
  return null
}
