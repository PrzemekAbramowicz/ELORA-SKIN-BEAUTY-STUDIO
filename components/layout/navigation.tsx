'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { links } from '@/data/brand'
import { EloraMark } from './mark'

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const finishNavigation = useRef<(() => void) | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const curtain = useRef<HTMLDivElement>(null)
  const lastPath = useRef(pathname)

  function positionMenu() {
    const menu = dialog.current
    const button = trigger.current
    if (!menu || !button) return
    const bounds = button.getBoundingClientRect()
    const x = bounds.left + bounds.width / 2
    const y = bounds.top + bounds.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    menu.style.setProperty('--menu-x', `${x}px`)
    menu.style.setProperty('--menu-y', `${y}px`)
    menu.style.setProperty('--menu-radius', `${Math.ceil(radius)}px`)
  }

  useEffect(() => {
    const compact = matchMedia('(max-width: 860px)')
    const resizeMenu = () => {
      if (!compact.matches) dialog.current?.close()
      else if (dialog.current?.open) positionMenu()
    }
    compact.addEventListener('change', resizeMenu)
    window.addEventListener('resize', resizeMenu)
    return () => {
      compact.removeEventListener('change', resizeMenu)
      window.removeEventListener('resize', resizeMenu)
    }
  }, [])

  useEffect(() => {
    const header = trigger.current?.closest('header')
    if (!header) return
    let frame = 0
    const tone = () => {
      const probe = header.getBoundingClientRect()
      const y = Math.max(10, probe.top + probe.height / 2)
      const dark = Array.from(document.querySelectorAll<HTMLElement>('[data-surface="dark"]')).some(section => {
        const bounds = section.getBoundingClientRect()
        return bounds.left <= 12 && bounds.width >= innerWidth * .72 && bounds.top <= y && bounds.bottom >= y
      })
      header.dataset.tone = dark ? 'dark' : 'light'
    }
    const requestTone = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(tone) }
    requestTone()
    window.addEventListener('scroll', requestTone, { passive: true })
    window.addEventListener('resize', requestTone)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestTone)
      window.removeEventListener('resize', requestTone)
    }
  }, [pathname])

  useLayoutEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    dialog.current?.close()
    finishNavigation.current?.()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const wash = curtain.current?.animate([
      { opacity: 0, transform: 'translateY(-12px)' },
      { opacity: .18, transform: 'translateY(0)', offset: .36 },
      { opacity: 0, transform: 'translateY(12px)' },
    ], { duration: 720, easing: 'ease-in-out' })
    return () => wash?.cancel()
  }, [pathname])

  const current = (href: string) => pathname === href || pathname.startsWith(href + '/')
  const close = () => dialog.current?.close()

  function navigate(event: { preventDefault(): void }, href: string) {
    if (href === pathname) {
      close()
      return
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    event.preventDefault()
    finishNavigation.current?.()
    document.startViewTransition(() => new Promise<void>(resolve => {
      const finish = () => {
        window.clearTimeout(timeout)
        if (finishNavigation.current === finish) finishNavigation.current = null
        resolve()
      }
      const timeout = window.setTimeout(finish, 700)
      finishNavigation.current = finish
      router.push(href)
    }))
  }

  return <>
    <nav className="desktop-nav" aria-label="Menu główne">
      {links.map(link => <Link key={link.href} href={link.href} onNavigate={event => navigate(event, link.href)} aria-current={current(link.href) ? 'page' : undefined}>{link.label}</Link>)}
    </nav>
    <div className="nav-actions">
      <Link className="button header-cta" href="/rezerwacja" onNavigate={event => navigate(event, '/rezerwacja')}>Umów wizytę <ArrowUpRight size={15} aria-hidden="true" /></Link>
      <button ref={trigger} className="menu-toggle icon-button" aria-label="Otwórz menu" aria-haspopup="dialog" aria-controls="mobile-menu"
        onClick={() => {
          if (dialog.current?.open) return
          positionMenu()
          dialog.current?.showModal()
        }}>
        <span className="menu-glyph" aria-hidden="true" />
      </button>
    </div>
    <dialog className="mobile-menu" id="mobile-menu" ref={dialog} aria-label="Menu główne" data-lenis-prevent>
      <div className="menu-wash" aria-hidden="true"><EloraMark /></div>
      <div className="mobile-menu-top"><Link href="/" className="mobile-brand" onNavigate={event => navigate(event, '/')}><EloraMark /> ÉLORA</Link></div>
      <button className="menu-close icon-button" autoFocus aria-label="Zamknij menu" onClick={close}><X size={21} aria-hidden="true" /></button>
      <nav aria-label="Mapa witryny">
        {links.map((link, index) => <Link key={link.href} href={link.href} onNavigate={event => navigate(event, link.href)}
          style={{ '--link-delay': `${index * 24}ms` } as React.CSSProperties} aria-current={current(link.href) ? 'page' : undefined}>{link.label}<ArrowUpRight size={24} aria-hidden="true" /></Link>)}
      </nav>
      <Link className="button light" href="/rezerwacja" onNavigate={event => navigate(event, '/rezerwacja')}>Umów wizytę <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </dialog>
    <div className="route-curtain" ref={curtain} aria-hidden="true" />
  </>
}
