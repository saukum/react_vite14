import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Card, CardContent } from '@/components/ui/card'
import { faq } from '../content'
import { Section } from './Section'

export function Faq() {
  return (
    <Section id="faq" kicker="Вопросы" title="Частые вопросы" narrow tinted>
      <Card className="py-1">
        <CardContent>
          <Accordion type="single" collapsible>
            {faq.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="py-4 text-base font-semibold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-base text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </Section>
  )
}
