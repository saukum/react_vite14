import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { steps } from '../content'
import { Section } from './Section'

export function Process() {
  return (
    <Section
      id="process"
      kicker="Как мы работаем"
      title="Пять понятных шагов"
      lead="От заявки до визы в паспорте."
    >
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Card className="h-full text-base">
              <CardHeader>
                <Badge className="mb-2 size-9 rounded-full bg-brand-gradient p-0 text-sm font-extrabold text-white">{i + 1}</Badge>
                <CardTitle>
                  <h3>{s.title}</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                {s.text}
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  )
}
