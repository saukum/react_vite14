import { steps } from '../content'

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <h2>Как мы работаем</h2>
        <p className="section__lead">Пять понятных шагов от заявки до визы.</p>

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
