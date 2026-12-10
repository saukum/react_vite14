import { stats } from '../content'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">Визовая поддержка под ключ</p>
          <h1>
            Поможем оформить визу <em>без лишних ошибок и стресса</em>
          </h1>
          <p className="lead">
            Подберём тип визы, проверим документы, заполним анкету и запишем на
            подачу. Вы всегда знаете, на каком этапе заявка и что делать
            дальше.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">
              Бесплатная консультация
            </a>
            <a className="btn btn--ghost" href="#countries">
              Выбрать направление
            </a>
          </div>
        </div>

        <aside className="hero__card" aria-label="Паспорт">
          <div className="passport">
            <div className="passport__stamp">VISA</div>
            <div className="passport__line" />
            <div className="passport__line passport__line--short" />
            <div className="passport__line" />
            <div className="passport__code">V&lt;&lt;VISA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
          </div>
        </aside>
      </div>

      <div className="container">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
