import { steps } from '../content'

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <header className="section__head">
          <p className="kicker">Как мы работаем</p>
          <h2>Пять понятных шагов</h2>
          <p className="section__lead">От заявки до визы в паспорте.</p>
        </header>

        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title} className="steps__item">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
