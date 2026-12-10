import { destinations } from '../content'

type Props = {
  onSelect: (country: string) => void
}

export function Destinations({ onSelect }: Props) {
  return (
    <section className="section" id="countries">
      <div className="container">
        <h2>Направления</h2>
        <p className="section__lead">
          Оформляем визы в популярные страны. Не нашли свою? Напишите нам —
          подскажем, можем ли помочь.
        </p>

        <div className="grid grid--3">
          {destinations.map((d) => (
            <article key={d.name} className="card">
              <div className="card__head">
                <span className="card__code" aria-hidden="true">
                  {d.code}
                </span>
                <h3>{d.name}</h3>
              </div>
              <ul className="tags">
                {d.visas.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
              <p>{d.note}</p>
              <a
                className="link"
                href="#contact"
                onClick={() => onSelect(d.name)}
              >
                Оставить заявку →
              </a>
            </article>
          ))}
        </div>

        <p className="muted small">
          Сроки и консульские сборы устанавливает консульство и могут
          меняться — актуальные данные сообщим при консультации.
        </p>
      </div>
    </section>
  )
}
