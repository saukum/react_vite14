import { useState } from 'react'
import type { FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
  contacts,
  destinations,
  studyCountries,
  studyOption,
} from '../content'

type Props = {
  country: string
  onCountryChange: (country: string) => void
}

const info = [
  {
    icon: Phone,
    label: 'Телефон',
    value: contacts.phone,
    href: contacts.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: contacts.email,
    href: `mailto:${contacts.email}`,
  },
  { icon: MapPin, label: 'Адрес', value: contacts.address },
  { icon: Clock, label: 'Режим работы', value: contacts.hours },
]

// Высота 44px и шрифт 16px: удобно нажимать, iOS не увеличивает страницу.
const control = 'h-11 text-base'

export function ContactForm({ country, onCountryChange }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [agree, setAgree] = useState(false)

  // Сервера у сайта нет: заявка уходит через почтовый клиент пользователя.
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
    <section id="contact" className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:gap-16">
        <div>
          <Badge variant="outline" className="mb-3">
            Контакты
          </Badge>
          <h2 className="text-balance">
            Оставьте заявку
          </h2>
          <p className="mt-3 text-[1.05rem] text-muted-foreground">
            Расскажите, куда и когда планируете поездку. Мы свяжемся с вами и
            бесплатно подскажем, с чего начать.
          </p>

          <ul className="mt-8 grid gap-5">
            {info.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-3">
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-md border bg-secondary text-link"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} className="font-medium hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Card className="shadow-lg">
          <CardContent>
            <form onSubmit={handleSubmit}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">Ваше имя</FieldLabel>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    className={control}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="phone">Телефон</FieldLabel>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 ___ ___ __ __"
                    required
                    className={control}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="country">Направление</FieldLabel>
                  <Select value={country} onValueChange={onCountryChange}>
                    <SelectTrigger
                      id="country"
                      className="w-full text-base data-[size=default]:h-11"
                    >
                      <SelectValue placeholder="Пока не выбрал(а)" />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      {destinations.map((d) => (
                        <SelectItem key={d.name} value={d.name} className="py-2.5">
                          {d.name}
                        </SelectItem>
                      ))}
                      {studyCountries.map((c) => (
                        <SelectItem
                          key={c.code}
                          value={studyOption(c.name)}
                          className="py-2.5"
                        >
                          {studyOption(c.name)}
                        </SelectItem>
                      ))}
                      <SelectItem value="Другая страна" className="py-2.5">
                        Другая страна
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="comment">Комментарий</FieldLabel>
                  <Textarea
                    id="comment"
                    name="comment"
                    placeholder="Цель поездки, желаемые даты, вопросы"
                    className="min-h-24 text-base"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </Field>

                <Field orientation="horizontal">
                  <Checkbox
                    id="agree"
                    required
                    className="size-5"
                    checked={agree}
                    onCheckedChange={(v) => setAgree(v === true)}
                  />
                  <FieldLabel htmlFor="agree" className="font-normal">
                    Согласен(на) на обработку персональных данных
                  </FieldLabel>
                </Field>

                <Button type="submit" size="lg" className="h-11 text-base">
                  <Send data-icon="inline-start" />
                  Отправить заявку
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Откроется ваша почтовая программа с готовым письмом.
                </p>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
