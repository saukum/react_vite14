import { ArrowRight, Check, Loader, ShieldCheck } from 'lucide-react'
import { stats } from '../content'

const trust = [
  'Бесплатная консультация',
  'Работаем по договору',
  'Сопровождаем до результата',
]

const timeline = [
  { label: 'Документы проверены', done: true },
  { label: 'Анкета заполнена', done: true },
  { label: 'Запись на подачу', done: false },
]

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__text">
          <p className="pill">
            <ShieldCheck size={16} aria-hidden="true" />
            Визовая поддержка под ключ
          </p>
          <h1>
            Виза без лишних <span className="grad">ошибок и стресса</span>
          </h1>
          <p className="lead">
            Подберём тип визы, проверим документы, заполним анкету и запишем на
            подачу. Вы всегда знаете, на каком этапе заявка.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#contact">
              Бесплатная консультация
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--soft btn--lg" href="#countries">
              Направления
            </a>
          </div>

          <ul className="trust">
            {trust.map((t) => (
              <li key={t}>
                <Check size={16} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <aside className="status" aria-label="Пример статуса заявки">
          <div className="status__head">
            <span className="status__badge">Пример</span>
            <strong>Заявка · Шенген</strong>
          </div>
          <ol className="status__list">
            {timeline.map((t) => (
              <li key={t.label} className={t.done ? 'is-done' : 'is-active'}>
                <span className="status__dot" aria-hidden="true">
                  {t.done ? <Check size={14} /> : <Loader size={14} />}
                </span>
                {t.label}
              </li>
            ))}
          </ol>
          <div className="status__bar" aria-hidden="true">
            <span />
          </div>
          <p className="status__note">Обновления — по каждому шагу</p>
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
