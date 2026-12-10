import { ChevronDown } from 'lucide-react'
import { faq } from '../content'

export function Faq() {
  return (
    <section className="section section--tint" id="faq">
      <div className="container container--narrow">
        <header className="section__head">
          <p className="kicker">Вопросы</p>
          <h2>Частые вопросы</h2>
        </header>

        <div className="faq">
          {faq.map((item) => (
            <details key={item.q} className="faq__item">
              <summary>
                <span>{item.q}</span>
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
