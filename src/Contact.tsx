import { contactCopy } from './content'
import { contactMethods } from './contacts'
import { ContactIcon, Icon } from './icons'

type ContactLinksMode = 'main' | 'dialog' | 'footer'

function ContactIntro() {
  return <><h2 id="contacts-title">{contactCopy.headline}</h2><p>{contactCopy.description}</p></>
}

function ContactLinks({ mode = 'main' }: { mode?: ContactLinksMode }) {
  const methods = mode === 'footer' ? contactMethods.filter(({ id }) => id !== 'phone') : contactMethods

  return (
    <ul className={`contact-links contact-links-${mode}`} aria-label="Способы связи">
      {methods.map((method) => {
        const { id, name, href, external } = method
        const label = mode === 'dialog' && id === 'phone' ? 'Позвонить' : name
        const detail = id === 'phone' ? method.label : 'Открыть чат'
        const caption = href ? detail : contactCopy.unavailable
        const visual = <>
          <ContactIcon name={id} />
          {mode !== 'footer' && <span className="contact-link-copy"><strong>{label}</strong>{caption && <small>{caption}</small>}</span>}
          {href && mode !== 'footer' && <Icon name="up-right" />}
        </>
        return (
          <li key={id}>
            {href ? (
              <a aria-label={mode === 'footer' ? label : undefined} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{visual}</a>
            ) : (
              <button disabled type="button" aria-label={mode === 'footer' ? `${label} · ${contactCopy.unavailable}` : undefined} title={mode === 'footer' ? `${label} · ${contactCopy.unavailable}` : undefined}>{visual}</button>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export const Contacts = { Intro: ContactIntro, Links: ContactLinks }
