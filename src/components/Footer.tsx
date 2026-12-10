import { brand } from '../content'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {year} {brand.name}. Все права защищены.
        </span>
        <span className="muted">
          Мы не являемся консульством и не гарантируем решение о выдаче визы.
        </span>
      </div>
    </footer>
  )
}
