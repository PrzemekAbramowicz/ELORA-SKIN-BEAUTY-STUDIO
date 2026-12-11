'use client'

import type { CSSProperties, FocusEvent, ReactNode } from 'react'

export function ScrollGallery({ children, count }: { children: ReactNode; count: number }) {
  function revealFocusedSlide(event: FocusEvent<HTMLElement>) {
    const slide = event.target.closest<HTMLElement>('.gallery-slide')
    const stage = slide?.closest<HTMLElement>('.kinetic-gallery')
    if (!slide || !stage || getComputedStyle(stage).position !== 'sticky') return

    const viewport = slide.closest<HTMLElement>('.gallery-viewport')?.getBoundingClientRect()
    const focus = event.target.getBoundingClientRect()
    if (viewport && focus.left >= viewport.left && focus.right <= viewport.right) return

    const index = Array.from(slide.parentElement?.children ?? []).indexOf(slide)
    if (index < 0 || count < 2) return
    const section = event.currentTarget
    const top = window.scrollY + section.getBoundingClientRect().top
    window.scrollTo({ top: top + (section.offsetHeight - stage.offsetHeight) * index / (count - 1), behavior: 'instant' })
  }

  return <section className="gallery-shell" aria-label="Wybrane zabiegi" onFocus={revealFocusedSlide}
    style={{ '--gallery-steps': count - 1 } as CSSProperties}>
    <div className="kinetic-gallery">
      <div className="gallery-chrome wrap">
        <p className="kicker"><i /> WYBRANE ZABIEGI</p>
        <div className="gallery-meter" aria-hidden="true">
          <span className="gallery-count">{Array.from({ length: count }, (_, index) => {
            const edge = (offset: number) => `${Math.min(100, Math.max(0, (index + offset) * 100 / Math.max(1, count - 1)))}%`
            return <span key={index} style={{ '--count-start': edge(-.5), '--count-end': edge(.5) } as CSSProperties}>
              {String(index + 1).padStart(2, '0')}
            </span>
          })}</span>
          <span className="gallery-meter-line" /><span>{String(count).padStart(2, '0')}</span>
        </div>
      </div>
      <div className="gallery-viewport"><div className="gallery-track">{children}</div></div>
    </div>
  </section>
}
