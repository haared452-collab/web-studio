import { useState, type CSSProperties, type MouseEventHandler, type ReactNode } from 'react'
import { about, faq, launch, numberLabel, pricing, projects, services, steps, studio } from './content'
import { ContactArt, FaqArt, LaunchArt, ServicesArt, StudioArt } from './SectionArt'
import { Contacts } from './Contact'
import { Icon } from './icons'

const delay = (index: number): CSSProperties => ({ '--reveal-delay': `${Math.min(index, 5) * 65}ms` }) as CSSProperties

export function SectionIndex({ number, children }: { number: string; children: ReactNode }) {
  return <div className="section-index"><span aria-hidden="true">{number}</span><span>{children}</span></div>
}

export function Portfolio() {
  return (
    <section className="section portfolio" id="works" aria-labelledby="works-title" tabIndex={-1}>
      <div className="shell">
        <header className="section-heading section-heading-split" data-reveal>
          <div><SectionIndex number="02">Портфолио</SectionIndex><h2 id="works-title">Наши работы</h2></div>
          <p>Демонстрационные концепции для трёх ниш. Посмотрите, как оформление, структура и мобильная версия меняются под задачи бизнеса.</p>
        </header>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project project-${project.id}`} key={project.id} data-reveal>
              <figure className="project-media">
                <div className="project-desktop">
                  <img src={`${import.meta.env.BASE_URL}portfolio/${project.id}-desktop.webp`} alt={`Компьютерная версия сайта ${project.name}`} width="1440" height="900" loading="lazy" decoding="async" />
                </div>
                <div className="project-mobile">
                  <img src={`${import.meta.env.BASE_URL}portfolio/${project.id}-mobile.webp`} alt={`Мобильная версия сайта ${project.name}`} width="390" height="844" loading="lazy" decoding="async" />
                </div>
              </figure>
              <div className="project-info">
                <div className="project-meta"><span>{numberLabel(index)}</span><span>{project.category}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Открыть сайт ${project.name} в новой вкладке`}>
                  Открыть сайт<Icon name="up-right" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title" tabIndex={-1}>
      <div className="shell services-layout">
        <header className="section-heading" data-reveal>
          <SectionIndex number="03">Услуги</SectionIndex>
          <h2 id="services-title">Создаём сайты под задачи вашего бизнеса</h2>
          <ServicesArt />
        </header>
        <ol className="service-list">
          {services.map((service, index) => (
            <li key={service.title} className="service" data-reveal style={delay(index)}>
              <div className="service-symbol"><Icon name={service.icon} /><span aria-hidden="true">{numberLabel(index)}</span></div>
              <div><h3>{service.title}</h3><p>{service.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Launch() {
  return (
    <section className="section launch" id="launch" aria-labelledby="launch-title">
      <div className="shell launch-panel">
        <div className="launch-intro" data-reveal>
          <SectionIndex number="04">Весь запуск — на нас</SectionIndex>
          <h2 id="launch-title">{launch.headline[0]} <span>{launch.headline[1]}</span></h2>
          <p>{launch.description}</p>
          <LaunchArt />
        </div>
        <div className="launch-groups">
          {launch.groups.map((group, index) => (
            <div className="launch-group" key={group.title} data-reveal style={delay(index)}>
              <h3>{group.title}</h3>
              <ul>{group.items.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Pricing({ onContact }: { onContact: MouseEventHandler<HTMLButtonElement> }) {
  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title" tabIndex={-1}>
      <div className="shell">
        <header className="section-heading" data-reveal>
          <SectionIndex number="05">Условия сотрудничества</SectionIndex>
          <h2 id="pricing-title">Стоимость</h2>
        </header>
        <div className="price-panel" data-reveal data-ambient>
          <div className="price-lead">
            <h3>{pricing.title}</h3>
            <p className="price-amount"><span>от</span> <strong>{pricing.amount.replace(' ', '\u00a0')} ₽</strong></p>
            <button className="action action-primary" onClick={onContact} aria-haspopup="dialog">{studio.contactAction}<Icon name="up-right" /></button>
            <div className="payment">
              {pricing.payment.map((item) => <p key={item}><strong>50%</strong><span>{item}</span></p>)}
            </div>
          </div>
          <div className="price-includes">
            <h4>Что входит в базовый проект</h4>
            <ul>{pricing.items.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
          </div>
          <div className="price-notes">{pricing.notes.map((note) => <p key={note}>{note}</p>)}</div>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="shell">
        <header className="section-heading" data-reveal>
          <SectionIndex number="06">Этапы</SectionIndex><h2 id="process-title">Как мы работаем</h2>
        </header>
        <ol className="process-line" data-reveal>
          {steps.map((step, index) => (
            <li key={step.title} data-reveal style={delay(index)}>
              <div className="step-number" aria-hidden="true">{numberLabel(index)}</div>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="shell about-layout">
        <div className="about-copy" data-reveal>
          <SectionIndex number="07">О студии</SectionIndex>
          <h2 id="about-title">{about.headline}</h2>
          <p>{about.description}</p>
          <ul className="principles">{about.principles.map((principle) => <li key={principle}>{principle}</li>)}</ul>
        </div>
        <div className="about-visual" data-reveal><StudioArt /></div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="shell faq-layout">
        <header className="section-heading" data-reveal>
          <SectionIndex number="08">FAQ</SectionIndex><h2 id="faq-title">Частые вопросы</h2>
          <FaqArt />
        </header>
        <div className="faq-items" data-reveal>
          {faq.map(([question, answer], index) => {
            const expanded = open === index
            return (
              <div className="faq-item" key={question}>
                <h3><button id={`question-${index}`} type="button" aria-expanded={expanded} aria-controls={`answer-${index}`} onClick={() => setOpen(expanded ? null : index)}>
                  <span>{question}</span><i aria-hidden="true" />
                </button></h3>
                <div className="faq-answer" role="region" id={`answer-${index}`} aria-labelledby={`question-${index}`} aria-hidden={!expanded} data-open={expanded}>
                  <div><p>{answer}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section className="section contact" id="contacts" aria-labelledby="contacts-title" tabIndex={-1}>
      <ContactArt />
      <div className="shell contact-layout">
        <div className="section-heading" data-reveal>
          <SectionIndex number="09">Контакты</SectionIndex>
          <Contacts.Intro />
        </div>
        <div data-reveal><Contacts.Links /></div>
      </div>
    </section>
  )
}
