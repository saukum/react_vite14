import {
  CalendarCheck,
  Compass,
  FileCheck,
  FileText,
  Mic,
  RotateCcw,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { services } from '../content'
import { Section } from './Section'

// Порядок иконок соответствует порядку услуг в content.ts.
const icons: LucideIcon[] = [
  Compass,
  FileCheck,
  FileText,
  CalendarCheck,
  Mic,
  RotateCcw,
]

export function Services() {
  return (
    <Section
      id="services"
      kicker="Услуги"
      title="Берём бумажную часть на себя"
      lead="Вы занимаетесь подготовкой к поездке, а мы — документами и записью."
      tinted
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[i] ?? Compass
          return (
            <Card key={s.title} className="text-base">
              <CardHeader>
                <span
                  className="mb-3 grid size-10 place-items-center rounded-md border bg-secondary text-link"
                  aria-hidden="true"
                >
                  <Icon className="size-5" />
                </span>
                <CardTitle>
                  <h3>{s.title}</h3>
                </CardTitle>
                <CardDescription className="text-base">{s.text}</CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}
