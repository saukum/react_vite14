import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { brand, contacts, navLinks } from '../content'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [open, setOpen] = useState(false)
  const target = useRef<string | null>(null)

  // Пока меню открыто, прокрутка заблокирована, поэтому переходим
  // к разделу только после его закрытия.
  function goTo(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    target.current = e.currentTarget.getAttribute('href')
    setOpen(false)
  }

  function handleClosed(e: Event) {
    const hash = target.current
    if (!hash) return
    e.preventDefault()
    target.current = null
    history.pushState(null, '', hash)
    document.querySelector(hash)?.scrollIntoView()
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/92 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <a href="#top" className="mr-auto flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-md bg-brand-gradient text-white">
            <Globe className="size-5" aria-hidden="true" />
          </span>
          <span className="grid leading-tight">
            <span className="font-bold text-heading">{brand.name}</span>
            <span className="text-xs text-muted-foreground">{brand.tagline}</span>
          </span>
        </a>

        <nav aria-label="Основное меню" className="hidden lg:flex">
          {navLinks.map((link) => (
            <Button key={link.href} asChild variant="ghost" className="h-9 px-3">
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
        </nav>

        <a
          href={contacts.phoneHref}
          className="mx-2 hidden text-sm font-bold whitespace-nowrap text-heading xl:block"
        >
          {contacts.phone}
        </a>

        <ThemeToggle />

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="size-10 lg:hidden"
              aria-label="Открыть меню"
            >
              <Menu />
            </Button>
          </SheetTrigger>

          <SheetContent
            showCloseButton={false}
            className="gap-0"
            onCloseAutoFocus={handleClosed}
          >
            <div className="flex items-center justify-between p-4">
              <SheetTitle>Меню</SheetTitle>
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10"
                  aria-label="Закрыть меню"
                >
                  <X />
                </Button>
              </SheetClose>
            </div>
            <SheetDescription className="sr-only">
              Разделы сайта и контакты
            </SheetDescription>
            <Separator />

            <nav aria-label="Мобильное меню" className="grid p-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={goTo}
                  className="rounded-lg px-3 py-3.5 text-base font-medium hover:bg-muted"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto grid gap-2 p-4">
              <Button asChild className="h-12 text-base">
                <a href="#contact" onClick={goTo}>
                  Оставить заявку
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12 text-base">
                <a href={contacts.phoneHref}>{contacts.phone}</a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
