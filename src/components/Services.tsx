import {
  CalendarCheck,
  Compass,
  FileCheck,
  FileText,
  Mic,
  RotateCcw,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { services } from '../content'

// Порядок иконок соответствует порядку услуг в content.ts.
const icons: LucideIcon[] = [
  Compass,
  FileCheck,
  FileText,
  CalendarCheck,
  Mic,
  RotateCcw,
]

export function Services() {
  return (
    <section className="section section--tint" id="services">
      <div className="container">
        <header className="section__head">
          <p className="kicker">Услуги</p>
          <h2>Берём бумажную часть на себя</h2>
          <p className="section__lead">
            Вы занимаетесь подготовкой к поездке, а мы — документами и записью.
          </p>
        </header>

        <div className="grid grid--cards">
          {services.map((s, i) => {
            const Icon = icons[i] ?? Compass
            return (
              <article key={s.title} className="card">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
