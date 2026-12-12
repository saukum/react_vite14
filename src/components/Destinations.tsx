import ArrowOutward from '@mui/icons-material/ArrowOutward'
import Avatar from '@mui/material/Avatar'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { destinations } from '../content'
import { Section } from './Section'

type Props = {
  onSelect: (country: string) => void
}

export function Destinations({ onSelect }: Props) {
  return (
    <Section
      id="countries"
      kicker="Направления"
      title="Куда планируете поехать?"
      lead="Оформляем визы в популярные страны. Не нашли свою? Напишите нам — подскажем, можем ли помочь."
    >
      <Grid container spacing={2}>
        {destinations.map((d) => (
          <Grid key={d.name} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea
                href="#contact"
                onClick={() => onSelect(d.name)}
                aria-label={`${d.name}: оставить заявку`}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  justifyContent: 'flex-start',
                }}
              >
                <CardHeader
                  avatar={
                    <Avatar
                      variant="rounded"
                      sx={{
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                      }}
                    >
                      {d.code}
                    </Avatar>
                  }
                  title={d.name}
                  action={<ArrowOutward color="action" />}
                  slotProps={{
                    title: { component: 'h3', variant: 'h3' },
                    action: { sx: { alignSelf: 'center', m: 0 } },
                  }}
                />
                <CardContent sx={{ pt: 0 }}>
                  <Stack
                    direction="row"
                    useFlexGap
                    sx={{ flexWrap: 'wrap', gap: 0.75, mb: 2 }}
                  >
                    {d.visas.map((v) => (
                      <Chip key={v} size="small" label={v} />
                    ))}
                  </Stack>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {d.note}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography
        variant="caption"
        component="p"
        sx={{ color: 'text.secondary', mt: 2.5 }}
      >
        Сроки и консульские сборы устанавливает консульство и могут меняться —
        актуальные данные сообщим при консультации.
      </Typography>
    </Section>
  )
}
