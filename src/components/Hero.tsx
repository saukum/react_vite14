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
      className="bg-[radial-gradient(56rem_26rem_at_85%_0%,rgb(27_138_143/0.35),transparent),linear-gradient(160deg,var(--navy),var(--navy-2))] pt-10 pb-10 text-[#d6e2f0] lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <Badge className="mb-5 h-7 bg-white/10 px-3 font-semibold tracking-wider text-highlight uppercase">
              <ShieldCheck aria-hidden="true" />
              Визовая поддержка под ключ
            </Badge>
            <h1 className="text-balance text-white">
              Виза без лишних{' '}
              <span className="text-highlight">ошибок и стресса</span>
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
                className="h-11 border-white/40 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white dark:border-white/40 dark:bg-transparent dark:hover:bg-white/10"
              >
                <a href="#countries">Направления</a>
              </Button>
            </div>

            <ul className="mt-7 grid gap-2 text-sm sm:flex sm:flex-wrap sm:gap-x-5">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 text-highlight" aria-hidden="true" />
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
            <Card key={s.label} size="sm" className="bg-white/5 text-[#d6e2f0] ring-white/15">
              <CardContent>
                <dt className="text-[1.6rem] font-extrabold text-white">{s.value}</dt>
                <dd>{s.label}</dd>
              </CardContent>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  )
}
