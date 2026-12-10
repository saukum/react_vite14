import { ArrowUpRight } from 'lucide-react'
import { destinations } from '../content'

type Props = {
  onSelect: (country: string) => void
}

export function Destinations({ onSelect }: Props) {
  return (
    <section className="section" id="countries">
      <div className="container">
        <header className="section__head">
          <p className="kicker">Направления</p>
          <h2>Куда планируете поехать?</h2>
          <p className="section__lead">
            Оформляем визы в популярные страны. Не нашли свою? Напишите нам —
            подскажем, можем ли помочь.
          </p>
        </header>

        <div className="grid grid--cards">
          {destinations.map((d) => (
            <a
              key={d.name}
              className="card card--link"
              href="#contact"
              onClick={() => onSelect(d.name)}
              aria-label={`${d.name}: оставить заявку`}
            >
              <div className="card__head">
                <span className="code" aria-hidden="true">
                  {d.code}
                </span>
                <h3>{d.name}</h3>
                <ArrowUpRight className="card__arrow" size={20} aria-hidden="true" />
              </div>
              <ul className="tags">
                {d.visas.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
              <p>{d.note}</p>
            </a>
          ))}
        </div>

        <p className="fineprint">
          Сроки и консульские сборы устанавливает консульство и могут
          меняться — актуальные данные сообщим при консультации.
        </p>
      </div>
    </section>
  )
}
