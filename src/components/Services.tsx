import { services } from '../content'

export function Services() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <h2>Что мы делаем</h2>
        <p className="section__lead">
          Берём на себя бумажную часть, а вы занимаетесь подготовкой к поездке.
        </p>

        <div className="grid grid--3">
          {services.map((s, i) => (
            <article key={s.title} className="service">
              <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
