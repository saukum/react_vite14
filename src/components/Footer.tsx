import { brand } from '../content'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <strong>{brand.name}</strong>
        <span>© {year}. Все права защищены.</span>
        <span className="footer__note">
          Мы не являемся консульством и не гарантируем решение о выдаче визы.
        </span>
      </div>
    </footer>
  )
}
