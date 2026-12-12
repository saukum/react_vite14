import { ArrowRight, Check, Loader, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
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
    <section
      id="top"
      className="bg-[radial-gradient(60rem_30rem_at_50%_-10rem,var(--muted),transparent)] pt-10 pb-4 lg:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <Badge variant="secondary" className="mb-5 h-7 px-3">
              <ShieldCheck aria-hidden="true" />
              Визовая поддержка под ключ
            </Badge>
            <h1 className="text-4xl font-semibold tracking-tighter text-balance sm:text-5xl lg:text-6xl">
              Виза без лишних{' '}
              <span className="text-muted-foreground">ошибок и стресса</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Подберём тип визы, проверим документы, заполним анкету и запишем на
              подачу. Вы всегда знаете, на каком этапе заявка.
            </p>

            <div className="mt-8 grid gap-3 sm:flex">
              <Button asChild className="h-12 px-6 text-base">
                <a href="#contact">
                  Бесплатная консультация
                  <ArrowRight data-icon="inline-end" />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 px-6 text-base">
                <a href="#countries">Направления</a>
              </Button>
            </div>

            <ul className="mt-7 grid gap-2 text-sm sm:flex sm:flex-wrap sm:gap-x-5">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <Card aria-label="Пример статуса заявки" className="shadow-xl">
            <CardHeader>
              <CardTitle>Заявка · Шенген</CardTitle>
              <CardDescription>Обновления — по каждому шагу</CardDescription>
              <CardAction>
                <Badge variant="outline">Пример</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="grid gap-4">
              <ol className="grid gap-3">
                {timeline.map((t) => (
                  <li key={t.label} className="flex items-center gap-3">
                    <span
                      className={cn(
                        'grid size-7 place-items-center rounded-full',
                        t.done
                          ? 'bg-primary text-primary-foreground'
                          : 'border text-muted-foreground',
                      )}
                      aria-hidden="true"
                    >
                      {t.done ? (
                        <Check className="size-4" />
                      ) : (
                        <Loader className="size-4 motion-safe:animate-spin" />
                      )}
                    </span>
                    <span className={cn(!t.done && 'text-muted-foreground')}>
                      {t.label}
                    </span>
                  </li>
                ))}
              </ol>
              <Progress value={66} aria-label="Готовность заявки в примере" />
            </CardContent>
          </Card>
        </div>

        <dl className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-16">
          {stats.map((s) => (
            <Card key={s.label} size="sm">
              <CardContent>
                <dt className="text-2xl font-semibold tracking-tight">{s.value}</dt>
                <dd className="text-muted-foreground">{s.label}</dd>
              </CardContent>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  )
}
