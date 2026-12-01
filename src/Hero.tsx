import type { MouseEventHandler } from 'react'
import portal from './art/portal.svg'
import { studio } from './content'
import { Icon } from './icons'

export default function Hero({ onContact }: { onContact: MouseEventHandler<HTMLButtonElement> }) {
  return (
    <section className="hero-region" id="hero" aria-labelledby="hero-title" tabIndex={-1} data-ambient>
      <div className="hero shell">
        <h1 className="hero-title" id="hero-title">
          {studio.headline.map((line, index) => <span key={line}>{index === 0 ? '' : ' '}{line}</span>)}
        </h1>
        <figure className="hero-art" aria-hidden="true">
          <img src={portal} width="660" height="640" alt="" fetchPriority="high" />
        </figure>
        <div className="hero-detail">
          <p>{studio.description}</p>
          <div className="hero-actions">
            <button className="action action-primary" onClick={onContact} aria-haspopup="dialog">{studio.contactAction}<Icon name="up-right" /></button>
            <a className="action action-secondary" href="#works">{studio.workAction}<Icon name="forward" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
