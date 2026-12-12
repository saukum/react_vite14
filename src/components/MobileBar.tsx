import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { contacts } from '../content'

// Нижняя панель с быстрыми действиями — только на телефонах.
export function MobileBar() {
  return (
    <>
      {/* Отступ, чтобы панель не закрывала подвал. */}
      <div className="h-[calc(4.25rem+env(safe-area-inset-bottom))] md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2.5 border-t bg-background/85 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden">
        <Button asChild variant="outline" className="h-11 px-4 text-base">
          <a href={contacts.phoneHref}>
            <Phone data-icon="inline-start" />
            Позвонить
          </a>
        </Button>
        <Button asChild className="h-11 flex-1 text-base">
          <a href="#contact">Оставить заявку</a>
        </Button>
      </div>
    </>
  )
}
