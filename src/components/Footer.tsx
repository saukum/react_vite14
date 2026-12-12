import { brand } from '../content'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-1.5 px-4 py-7 text-sm md:flex-row md:items-center md:gap-6">
        <span className="font-bold text-heading">{brand.name}</span>
        <span>© {year}. Все права защищены.</span>
        <span className="md:ml-auto">
          Мы не являемся консульством и не гарантируем решение о выдаче визы.
        </span>
      </div>
    </footer>
  )
}
