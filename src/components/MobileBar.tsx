import { Phone } from 'lucide-react'
import { contacts } from '../content'

// Липкая панель с быстрыми действиями — только на телефонах.
export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a className="btn btn--soft" href={contacts.phoneHref}>
        <Phone size={18} aria-hidden="true" />
        Позвонить
      </a>
      <a className="btn btn--primary" href="#contact">
        Оставить заявку
      </a>
    </div>
  )
}
