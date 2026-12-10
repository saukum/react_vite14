import { faq } from '../content'

export function Faq() {
  return (
    <section className="section section--alt" id="faq">
      <div className="container container--narrow">
        <h2>Частые вопросы</h2>

        <div className="faq">
          {faq.map((item) => (
            <details key={item.q} className="faq__item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
