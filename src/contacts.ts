const workPhone = '+7 950 936 60 56'

export const contacts: {
  telegramChatUrl: string | null
  maxChatUrl: string | null
  whatsappNumber: string | null
  phoneNumber: string | null
} = {
  telegramChatUrl: 'https://t.me/haaredweb',
  maxChatUrl: 'https://max.ru/u/f9LHodD0cOJpa6IQIr8TBOXsa0DFfUPcjVEjP6SPLtS-LFdguepo3HFhj-Q',
  whatsappNumber: workPhone,
  phoneNumber: workPhone,
}

const whatsappMessage = 'Здравствуйте! Хотел бы обсудить разработку сайта'
const internationalNumber = /^\+[1-9]\d{6,14}$/

function normalizePhone(value: string | null) {
  const number = value?.replace(/[\s().-]/g, '') ?? ''
  return internationalNumber.test(number) ? number : null
}

function directChat(value: string | null, host: string) {
  if (!value) return null

  try {
    const url = new URL(value)
    const path = url.pathname.replace(/^\/+|\/+$/g, '')
    if (url.protocol !== 'https:' || url.host !== host || url.username || url.password || !path) return null
    return url.href
  } catch {
    return null
  }
}

const phone = normalizePhone(contacts.phoneNumber)
const whatsapp = normalizePhone(contacts.whatsappNumber)

export const contactMethods = [
  { id: 'telegram', name: 'Telegram', href: directChat(contacts.telegramChatUrl, 't.me'), external: true },
  { id: 'max', name: 'MAX', href: directChat(contacts.maxChatUrl, 'max.ru'), external: true },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: whatsapp ? 'https://wa.me/' + whatsapp.slice(1) + '?text=' + encodeURIComponent(whatsappMessage) : null,
    external: true,
  },
  { id: 'phone', name: 'Телефон', href: phone ? 'tel:' + phone : null, label: phone ? contacts.phoneNumber : null, external: false },
] as const

export type ContactId = (typeof contactMethods)[number]['id']
export const hasContacts = contactMethods.some(({ href }) => href !== null)
