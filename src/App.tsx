import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { contactCopy, navigation, studio } from './content'
import { contactMethods, hasContacts } from './contacts'
import { Contacts } from './Contact'
import { usePagePosition, useStudioMotion } from './behavior'
import Hero from './Hero'
import { FooterArt } from './SectionArt'
import { Brand, Icon } from './icons'
import { About, ContactSection, FAQ, Launch, Portfolio, Pricing, Process, Services } from './Sections'

type NavId = (typeof navigation)[number]['id']
type Panel = { kind: 'contact' | 'menu'; open: boolean }

function Navigation({ active, className = '', onNavigate }: {
  active?: NavId | null
  className?: string
  onNavigate?: (id: NavId) => void
}) {
  return (
    <nav className={`site-nav ${className}`} aria-label="Основная навигация">
      {navigation.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={(event) => {
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onNavigate?.(id)
        }}>{title}</a>
      ))}
    </nav>
  )
}

function Footer() {
  const phone = contactMethods[3]
  return (
    <footer className="footer" data-ambient>
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand"><Brand /><p>{studio.about}</p></div>
          <FooterArt />
          <div className="footer-contacts">
            <Contacts.Links mode="footer" />
            {phone.href ? <a href={phone.href}>{phone.label}</a> : <span>Телефон · не подключён</span>}
          </div>
        </div>
        <div className="footer-base"><span suppressHydrationWarning>© {new Date().getFullYear()} WEB STUDIO</span></div>
      </div>
    </footer>
  )
}

export default function App() {
  const { active, compact } = usePagePosition()
  const [panel, setPanel] = useState<Panel>({ kind: 'contact', open: false })
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const destination = useRef<HTMLElement | null>(null)

  useStudioMotion()

  useLayoutEffect(() => {
    const element = dialog.current
    if (!panel.open || !element) return
    if (!element.open) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      document.body.style.setProperty('--dialog-scrollbar', `${scrollbarWidth}px`)
      element.showModal()
    }
    closeButton.current?.focus({ preventScroll: true })
  }, [panel])

  function openPanel(kind: Panel['kind'], trigger: HTMLButtonElement) {
    if (!dialog.current?.open) {
      opener.current = trigger
      destination.current = null
    }
    setPanel({ kind, open: true })
  }

  function closePanel() {
    dialog.current?.close()
  }

  function onPanelClosed() {
    document.body.style.removeProperty('--dialog-scrollbar')
    setPanel((previous) => ({ ...previous, open: false }))
    const focus = destination.current ?? opener.current
    focus?.focus({ preventScroll: true })
    destination.current = null
  }

  function navigateFromMenu(id: NavId) {
    destination.current = document.getElementById(id)
    closePanel()
  }

  const openContact = (event: MouseEvent<HTMLButtonElement>) => openPanel('contact', event.currentTarget)

  return (
    <>
      <a className="skip-link" href="#content">К основному содержанию</a>
      <header className="site-header" data-compact={compact}>
        <div className="header-surface">
          <div className="shell header-shell">
            <Brand name="Артур" />
            <Navigation active={active} className="header-nav" />
            <button className="header-contact" onClick={openContact} aria-haspopup="dialog">Связаться<Icon name="up-right" /></button>
            <button className="menu-button" type="button" aria-label="Открыть меню" aria-haspopup="dialog" aria-controls="site-panel" aria-expanded={panel.kind === 'menu' && panel.open} onClick={(event) => openPanel('menu', event.currentTarget)}><Icon name="menu" /></button>
          </div>
        </div>
      </header>

      <main id="content" tabIndex={-1}>
        <Hero onContact={openContact} />
        <Portfolio />
        <Services />
        <Launch />
        <Pricing onContact={openContact} />
        <Process />
        <About />
        <FAQ />
        <ContactSection />
      </main>

      <Footer />

      <dialog ref={dialog} id="site-panel" className={`panel panel-${panel.kind}`} aria-labelledby="panel-title"
        onClose={onPanelClosed}
        onClick={(event) => { if (event.target === event.currentTarget) closePanel() }}>
        <div className="panel-content">
          <button ref={closeButton} type="button" className="close-button" aria-label="Закрыть окно" onClick={closePanel}><Icon name="close" /></button>
          {panel.kind === 'contact' ? (
            <>
              <h2 id="panel-title">{studio.contactAction}</h2>
              <p>{hasContacts ? contactCopy.modalHint : 'Контактные данные будут добавлены перед запуском сайта.'}</p>
              <Contacts.Links mode="dialog" />
            </>
          ) : (
            <>
              <h2 id="panel-title">Меню</h2>
              <Navigation active={active} className="panel-nav" onNavigate={navigateFromMenu} />
              <button className="action action-primary" onClick={openContact} aria-haspopup="dialog">Связаться<Icon name="up-right" /></button>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
