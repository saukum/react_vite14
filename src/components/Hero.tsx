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
      className="bg-[radial-gradient(40rem_28rem_at_85%_0%,var(--glow-1),transparent_70%),radial-gradient(34rem_24rem_at_0%_40%,var(--glow-2),transparent_70%)] pt-10 pb-10 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <Badge className="mb-5 h-7 border-border bg-card px-3 font-semibold text-foreground">
              <ShieldCheck className="text-brand-2" aria-hidden="true" />
              Визовая поддержка под ключ
            </Badge>
            <h1 className="text-balance">
              Виза без лишних{' '}
              <span className="bg-brand-gradient bg-clip-text text-transparent">
                ошибок и стресса
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-[1.12rem]">
              Подберём тип визы, проверим документы, заполним анкету и запишем на
              подачу. Вы всегда знаете, на каком этапе заявка.
            </p>

            <div className="mt-8 grid gap-3 sm:flex">
              <Button asChild size="lg" className="h-11 px-6 text-base">
                <a href="#contact">
                  Бесплатная консультация
                  <ArrowRight data-icon="inline-end" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 bg-card px-6 text-base text-heading"
              >
                <a href="#countries">Направления</a>
              </Button>
            </div>

            <ul className="mt-7 grid gap-2 text-sm sm:flex sm:flex-wrap sm:gap-x-5">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-brand-2" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <Card aria-label="Пример статуса заявки" className="shadow-2xl">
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
                          ? 'bg-brand-gradient text-white'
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
              <Progress
                className="*:data-[slot=progress-indicator]:bg-brand-gradient"
                value={66} aria-label="Готовность заявки в примере" />
            </CardContent>
          </Card>
        </div>

        {/* dt и dd должны лежать не глубже одного div внутри dl. */}
        <dl className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-16">
          {stats.map((s) => (
            <Card key={s.label} size="sm" className="gap-0.5 px-4">
              <dt className="text-[1.6rem] font-extrabold text-heading">{s.value}</dt>
              <dd className="text-muted-foreground">{s.label}</dd>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  )
}
