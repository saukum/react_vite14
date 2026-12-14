import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { destinations, studyCountries, studyOption } from '../content'
import { Section } from './Section'

type Props = {
  onSelect: (country: string) => void
}

export function Destinations({ onSelect }: Props) {
  return (
    <Section
      id="countries"
      kicker="Направления"
      title="Куда планируете поехать?"
      lead="Оформляем визы в популярные страны. Не нашли свою? Напишите нам — подскажем, можем ли помочь."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => (
          <a
            key={d.name}
            href="#contact"
            onClick={() => onSelect(d.name)}
            aria-label={`${d.name}: оставить заявку`}
            className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Card className="h-full text-base transition group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:ring-foreground/25">
              <CardHeader className="items-center">
                <CardTitle className="flex items-center gap-3">
                  <span
                    className="grid size-10 place-items-center rounded-md bg-brand-gradient text-sm font-extrabold text-white"
                    aria-hidden="true"
                  >
                    {d.code}
                  </span>
                  <h3>{d.name}</h3>
                </CardTitle>
                <CardAction className="self-center">
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </CardAction>
              </CardHeader>
              <CardContent className="grid gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {d.visas.map((v) => (
                    <Badge key={v} variant="secondary">
                      {v}
                    </Badge>
                  ))}
                </div>
                <p className="text-muted-foreground">{d.note}</p>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>

      <Card className="mt-4 text-base">
        <CardHeader>
          <CardTitle>
            <h3>Студенческие визы в Европу</h3>
          </CardTitle>
          <CardDescription>
            Национальные визы (тип D) для учёбы. Выберите страну, чтобы оставить
            заявку.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-2 min-[360px]:grid-cols-2 lg:grid-cols-4">
            {studyCountries.map((c) => (
              <li key={c.code}>
                <a
                  href="#contact"
                  onClick={() => onSelect(studyOption(c.name))}
                  aria-label={`${c.name}: заявка на студенческую визу`}
                  className="flex h-full flex-col items-center gap-2 rounded-lg border p-2.5 text-center font-medium sm:flex-row sm:gap-2.5 sm:text-left transition outline-none hover:border-foreground/25 hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-md bg-brand-gradient text-xs font-extrabold text-white"
                    aria-hidden="true"
                  >
                    {c.code}
                  </span>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <p className="mt-5 text-xs text-muted-foreground">
        Сроки и консульские сборы устанавливает консульство и могут меняться —
        актуальные данные сообщим при консультации.
      </p>
    </Section>
  )
}
