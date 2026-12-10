import { useEffect, useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { brand, contacts, navLinks } from '../content'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Пока открыто мобильное меню: блокируем прокрутку, Esc закрывает.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`header${scrolled || open ? ' header--solid' : ''}`}>
      <div className="container header__inner">
        <a className="brand" href="#top" onClick={close}>
          <span className="brand__mark" aria-hidden="true">
            <Globe size={20} />
          </span>
          <span className="brand__text">
            <strong>{brand.name}</strong>
            <small>{brand.tagline}</small>
          </span>
        </a>

        <nav
          id="main-nav"
          className={`nav${open ? ' nav--open' : ''}`}
          aria-label="Основное меню"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="btn btn--primary nav__cta" href="#contact" onClick={close}>
            Оставить заявку
          </a>
          <a className="nav__phone" href={contacts.phoneHref}>
            {contacts.phone}
          </a>
        </nav>

        <div className="header__tools">
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn burger"
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
