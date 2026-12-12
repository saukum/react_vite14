import ArrowForward from '@mui/icons-material/ArrowForward'
import Check from '@mui/icons-material/Check'
import VerifiedUserOutlined from '@mui/icons-material/VerifiedUserOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import LinearProgress from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Stepper from '@mui/material/Stepper'
import Typography from '@mui/material/Typography'
import { stats } from '../content'

const trust = [
  'Бесплатная консультация',
  'Работаем по договору',
  'Сопровождаем до результата',
]

const timeline = ['Документы проверены', 'Анкета заполнена', 'Запись на подачу']

export function Hero() {
  return (
    <Box
      component="section"
      id="top"
      sx={(theme) => ({
        pt: { xs: 5, md: 11 },
        pb: { xs: 2, md: 4 },
        backgroundImage: `linear-gradient(180deg, rgba(${theme.vars!.palette.primary.mainChannel} / 0.14), transparent 75%)`,
      })}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Chip
              icon={<VerifiedUserOutlined />}
              label="Визовая поддержка под ключ"
              color="primary"
              variant="outlined"
              sx={{ mb: 2.5 }}
            />
            <Typography variant="h1" gutterBottom>
              Виза без лишних{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>
                ошибок и стресса
              </Box>
            </Typography>
            <Typography
              sx={{ color: 'text.secondary', fontSize: '1.125rem', maxWidth: 520 }}
            >
              Подберём тип визы, проверим документы, заполним анкету и запишем на
              подачу. Вы всегда знаете, на каком этапе заявка.
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ mt: 4 }}
            >
              <Button
                variant="contained"
                size="large"
                href="#contact"
                endIcon={<ArrowForward />}
              >
                Бесплатная консультация
              </Button>
              <Button variant="outlined" size="large" href="#countries">
                Направления
              </Button>
            </Stack>

            <Stack
              direction="row"
              useFlexGap
              sx={{ flexWrap: 'wrap', gap: 1, mt: 3 }}
            >
              {trust.map((t) => (
                <Chip key={t} icon={<Check />} label={t} />
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card elevation={6} aria-label="Пример статуса заявки">
              <CardHeader
                title="Заявка · Шенген"
                subheader="Обновления — по каждому шагу"
                action={<Chip size="small" label="Пример" />}
                slotProps={{ title: { sx: { fontWeight: 600 } } }}
              />
              <LinearProgress
                variant="determinate"
                value={66}
                aria-label="Готовность заявки в примере"
              />
              <CardContent>
                <Stepper activeStep={2} orientation="vertical">
                  {timeline.map((label) => (
                    <Step key={label}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mt: { xs: 5, md: 8 } }}>
          {stats.map((s) => (
            <Grid key={s.label} size={{ xs: 12, sm: 4 }}>
              <Paper variant="outlined" sx={{ p: 2.5, height: '100%' }}>
                <Typography variant="h5" component="p" sx={{ fontWeight: 700 }}>
                  {s.value}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {s.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
