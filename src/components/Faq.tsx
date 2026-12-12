import ExpandMore from '@mui/icons-material/ExpandMore'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Typography from '@mui/material/Typography'
import { faq } from '../content'
import { Section } from './Section'

export function Faq() {
  return (
    <Section id="faq" kicker="Вопросы" title="Частые вопросы" maxWidth="md" tinted>
      {faq.map((item, i) => (
        <Accordion key={item.q}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            id={`faq-${i}-header`}
            aria-controls={`faq-${i}-content`}
          >
            <Typography component="span" sx={{ fontWeight: 600 }}>
              {item.q}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography sx={{ color: 'text.secondary' }}>{item.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Section>
  )
}
