import { useState } from 'react'
import type { FormEvent } from 'react'
import { contacts, destinations } from '../content'

type Props = {
  country: string
  onCountryChange: (country: string) => void
}

export function ContactForm({ country, onCountryChange }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [agree, setAgree] = useState(false)

  // Формы без сервера нет: заявка уходит через почтовый клиент пользователя.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = `Заявка на визу${country ? `: ${country}` : ''}`
    const body = [
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Направление: ${country || 'не выбрано'}`,
      comment ? `Комментарий: ${comment}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:${contacts.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="section" id="contact">
      <div className="container contact">
        <div className="contact__info">
          <h2>Оставьте заявку</h2>
          <p className="section__lead">
            Расскажите, куда и когда планируете поездку. Мы свяжемся с вами и
            бесплатно подскажем, с чего начать.
          </p>

          <ul className="contact__list">
            <li>
              <span>Телефон</span>
              <a href={contacts.phoneHref}>{contacts.phone}</a>
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
            </li>
            <li>
              <span>Адрес</span>
              {contacts.address}
            </li>
            <li>
              <span>Режим работы</span>
              {contacts.hours}
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label>
            Ваше имя
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label>
            Телефон
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              required
              placeholder="+7 ___ ___ __ __"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>

          <label>
            Направление
            <select
              name="country"
              value={country}
              onChange={(e) => onCountryChange(e.target.value)}
            >
              <option value="">Пока не выбрал(а)</option>
              {destinations.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
              <option value="Другая страна">Другая страна</option>
            </select>
          </label>

          <label>
            Комментарий
            <textarea
              name="comment"
              rows={3}
              placeholder="Цель поездки, желаемые даты, вопросы"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </label>

          <label className="check">
            <input
              type="checkbox"
              required
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <span>Согласен(на) на обработку персональных данных</span>
          </label>

          <button className="btn btn--primary" type="submit">
            Отправить заявку
          </button>
          <p className="muted small">
            Откроется ваша почтовая программа с готовым письмом.
          </p>
        </form>
      </div>
    </section>
  )
}
