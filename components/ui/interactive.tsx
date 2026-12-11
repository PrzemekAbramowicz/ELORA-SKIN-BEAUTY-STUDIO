'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import { faq, reviews } from '@/data/content'

export function RevealObserver() {
  useEffect(() => {
    const seen = new WeakSet<Element>()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('is-visible')
        observer.unobserve(target)
      })
    }, { threshold: 0.12 })
    const watch = () => document.querySelectorAll('[data-reveal]').forEach(element => {
      if (seen.has(element)) return
      seen.add(element)
      observer.observe(element)
    })
    watch()
    const mutations = new MutationObserver(watch)
    const main = document.querySelector('main')
    if (main) mutations.observe(main, { childList: true, subtree: true })
    return () => { observer.disconnect(); mutations.disconnect() }
  }, [])
  return null
}

export function FAQ() {
  return <section className="wrap section faq-layout" id="faq">
    <div data-reveal><p className="kicker ruled">PRZED WIZYTĄ</p><h2>Warto<br /><em>wiedzieć.</em></h2></div>
    <div className="faq-list">
      {faq.map(([question, answer]) => <details key={question} name="pytania">
        <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
        <div className="faq-answer"><p>{answer}</p></div>
      </details>)}
    </div>
  </section>
}

export function Reviews() {
  const [index, setIndex] = useState(0)
  const move = (delta: number) => setIndex(value => (value + delta + reviews.length) % reviews.length)
  const [quote, name] = reviews[index]
  return <section className="reviews" aria-label="Opinie demonstracyjne">
    <div className="wrap" onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <h2 className="kicker">OPINIE DEMONSTRACYJNE</h2>
      <div aria-live="polite">
        <figure key={index} className="review-slide">
          <blockquote>„{quote}”</blockquote><figcaption>{name} · fikcyjna opinia</figcaption>
        </figure>
      </div>
      <div className="review-controls">
        <button className="icon-button" aria-label="Poprzednia opinia" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
        <span className="kicker" aria-label={`Opinia ${index + 1} z ${reviews.length}`}>0{index + 1} / 0{reviews.length}</span>
        <button className="icon-button" aria-label="Następna opinia" onClick={() => move(1)}><ArrowRight size={17} /></button>
      </div>
    </div>
  </section>
}

