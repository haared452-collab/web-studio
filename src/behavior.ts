import { useEffect, useState } from 'react'
import { navigation } from './content'

type NavId = (typeof navigation)[number]['id']

export function usePagePosition() {
  const [position, setPosition] = useState<{ active: NavId | null; compact: boolean }>({ active: null, compact: false })

  useEffect(() => {
    const sections = navigation.map(({ id }) => ({ id, element: document.getElementById(id) }))
    const hashTarget = window.location.hash.slice(1)
    if (hashTarget) document.getElementById(hashTarget)?.scrollIntoView({ behavior: 'instant' })

    let frame = 0
    function update() {
      frame = 0
      const scroll = window.scrollY
      const threshold = Math.min(220, window.innerHeight * .3)
      let active: NavId | null = null
      for (const { id, element } of sections) {
        if (element && element.getBoundingClientRect().top <= threshold) active = id
      }
      if (scroll > 0 && scroll + window.innerHeight >= document.documentElement.scrollHeight - 3) active = 'contacts'
      const compact = scroll > 48
      setPosition((previous) => previous.active === active && previous.compact === compact ? previous : { active, compact })
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return position
}

export function useStudioMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const revealObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target as HTMLElement
        element.dataset.reveal = 'visible'
        observer.unobserve(element)
      }
    }, { rootMargin: '0px 0px -36px 0px', threshold: 0 })
    for (const element of reveals) {
      if (element.getBoundingClientRect().top < window.innerHeight - 36) continue
      element.dataset.reveal = 'waiting'
      revealObserver.observe(element)
    }

    const ambientObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement
        element.dataset.ambient = entry.isIntersecting ? 'playing' : 'paused'
      }
    }, { rootMargin: '80px 0px' })
    const ambient = document.querySelectorAll<HTMLElement>('[data-ambient]')
    for (const element of ambient) ambientObserver.observe(element)

    return () => {
      revealObserver.disconnect()
      ambientObserver.disconnect()
      for (const element of reveals) element.dataset.reveal = ''
      for (const element of ambient) element.dataset.ambient = ''
    }
  }, [])
}
