'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { SerumMotion } from './serum-canvas'

const SerumCanvas = dynamic(() => import('./serum-canvas'), { ssr: false })

class GraphicsBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export function CampaignMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const motion = useRef<SerumMotion>({ hero: 0, story: 0, x: 0, y: 0 })
  const graphicsStopped = useRef(false)
  const [graphics, setGraphics] = useState(false)
  const [eligible, setEligible] = useState(false)
  const [compact, setCompact] = useState(false)
  const [active, setActive] = useState(false)
  const [ready, setReady] = useState(false)
  const stopGraphics = useCallback(() => {
    graphicsStopped.current = true
    setReady(false)
    setGraphics(false)
  }, [])

  useEffect(() => {
    const element = root.current
    const visual = stage.current
    if (!element || !visual) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const small = window.matchMedia('(max-width: 760px)')
    const fine = window.matchMedia('(pointer: fine)')
    const connection = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    let inFrame = false
    const updateVisibility = () => setActive(inFrame && !document.hidden)
    const visibility = new IntersectionObserver(([entry]) => { inFrame = entry.isIntersecting; updateVisibility() })
    visibility.observe(visual)
    document.addEventListener('visibilitychange', updateVisibility)

    const applyPreference = () => {
      setCompact(small.matches)
      setEligible(!reduced.matches)
      const supported = !graphicsStopped.current && !reduced.matches && !connection.connection?.saveData &&
        (connection.deviceMemory ?? 4) > 2 && typeof WebGL2RenderingContext !== 'undefined'
      if (!supported) setReady(false)
      setGraphics(supported)
    }
    const pointer = (event: PointerEvent) => {
      if (!fine.matches || reduced.matches || !inFrame) return
      motion.current.x = event.clientX / window.innerWidth * 2 - 1
      motion.current.y = event.clientY / window.innerHeight * 2 - 1
    }
    const resetPointer = () => { motion.current.x = 0; motion.current.y = 0 }
    const start = requestAnimationFrame(applyPreference)
    reduced.addEventListener('change', applyPreference)
    small.addEventListener('change', applyPreference)
    window.addEventListener('pointermove', pointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', resetPointer)
    return () => {
      cancelAnimationFrame(start)
      visibility.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
      reduced.removeEventListener('change', applyPreference)
      small.removeEventListener('change', applyPreference)
      window.removeEventListener('pointermove', pointer)
      document.documentElement.removeEventListener('pointerleave', resetPointer)
    }
  }, [])

  useEffect(() => {
    const element = root.current
    const hero = element?.querySelector<HTMLElement>('.campaign-hero')
    const story = element?.querySelector<HTMLElement>('.story')
    if (!element || !hero || !story || !eligible) return
    let cancelled = false
    let cleanup = () => {}
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        if (!compact) story.dataset.sequence = 'active'
        const progress = (value: number) => {
          motion.current.story = value
          const next = Math.min(2, Math.floor(value * 3))
          story.dataset.chapter = String(next)
          story.style.setProperty('--story-progress', String(value))
        }
        progress(0)
        ScrollTrigger.create({
          trigger: hero, start: 'top top', end: 'bottom top',
          onUpdate: self => { motion.current.hero = self.progress },
          onRefresh: self => { motion.current.hero = self.progress },
        })
        ScrollTrigger.create({
          trigger: story,
          start: compact ? 'top center' : 'top top',
          end: compact ? 'bottom center' : 'bottom bottom',
          onUpdate: self => progress(self.progress),
          onRefresh: self => progress(self.progress),
        })
        return () => {
          delete story.dataset.sequence
          delete story.dataset.chapter
          story.style.removeProperty('--story-progress')
          motion.current.hero = 0
          motion.current.story = 0
        }
      }, element)
      cleanup = () => media.revert()
    }).catch(() => { /* The unpinned story and poster remain available. */ })
    return () => { cancelled = true; cleanup() }
  }, [compact, eligible])

  return <div className="campaign" ref={root} data-graphics={ready ? 'live' : 'poster'}>
    <div className="serum-stage" ref={stage} aria-hidden="true">
      <div className="serum-orbit" />
      <div className="serum-poster">
        <Image src="/images/campaign/serum-form.webp" alt="" fill sizes="(max-width: 760px) 80vw, 55vw" preload />
      </div>
      {graphics && <div className="serum-webgl">
        <GraphicsBoundary><SerumCanvas motion={motion} compact={compact} active={active} onReady={setReady} onUnavailable={stopGraphics} /></GraphicsBoundary>
      </div>}
    </div>
    <div className="campaign-content">{children}</div>
  </div>
}
