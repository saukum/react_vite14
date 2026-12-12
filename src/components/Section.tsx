import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

type Props = {
  id: string
  kicker: string
  title: string
  lead?: string
  tinted?: boolean
  narrow?: boolean
  children: ReactNode
}

// Общий каркас секции: метка, заголовок и подводка.
export function Section({
  id,
  kicker,
  title,
  lead,
  tinted,
  narrow,
  children,
}: Props) {
  return (
    <section
      id={id}
      className={cn('py-16 lg:py-24', tinted && 'border-y bg-muted/40')}
    >
      <div className={cn('mx-auto px-4', narrow ? 'max-w-3xl' : 'max-w-6xl')}>
        <div className="mb-8 max-w-2xl lg:mb-12">
          <Badge variant="outline" className="mb-3">
            {kicker}
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {lead && <p className="mt-3 text-muted-foreground">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
