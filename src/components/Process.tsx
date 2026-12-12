import Step from '@mui/material/Step'
import StepContent from '@mui/material/StepContent'
import StepLabel from '@mui/material/StepLabel'
import Stepper from '@mui/material/Stepper'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { steps } from '../content'
import { Section } from './Section'

export function Process() {
  const theme = useTheme()
  const wide = useMediaQuery(theme.breakpoints.up('md'))

  return (
    <Section
      id="process"
      kicker="Как мы работаем"
      title="Пять понятных шагов"
      lead="От заявки до визы в паспорте."
    >
      {/* Это описание процесса, а не прогресс: все шаги показаны активными. */}
      <Stepper
        nonLinear
        orientation={wide ? 'horizontal' : 'vertical'}
        alternativeLabel={wide}
        sx={{ alignItems: wide ? 'flex-start' : 'stretch' }}
      >
        {steps.map((s) => (
          <Step key={s.title} active expanded>
            <StepLabel>
              <Typography component="h3" sx={{ fontWeight: 700 }}>
                {s.title}
              </Typography>
              {wide && (
                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary', mt: 1 }}
                >
                  {s.text}
                </Typography>
              )}
            </StepLabel>
            {!wide && (
              <StepContent>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {s.text}
                </Typography>
              </StepContent>
            )}
          </Step>
        ))}
      </Stepper>
    </Section>
  )
}
