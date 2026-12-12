import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined'
import EventAvailableOutlined from '@mui/icons-material/EventAvailableOutlined'
import ExploreOutlined from '@mui/icons-material/ExploreOutlined'
import FactCheckOutlined from '@mui/icons-material/FactCheckOutlined'
import RecordVoiceOverOutlined from '@mui/icons-material/RecordVoiceOverOutlined'
import ReplayOutlined from '@mui/icons-material/ReplayOutlined'
import Avatar from '@mui/material/Avatar'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { services } from '../content'
import { Section } from './Section'

// Порядок иконок соответствует порядку услуг в content.ts.
const icons = [
  ExploreOutlined,
  FactCheckOutlined,
  DescriptionOutlined,
  EventAvailableOutlined,
  RecordVoiceOverOutlined,
  ReplayOutlined,
]

export function Services() {
  return (
    <Section
      id="services"
      kicker="Услуги"
      title="Берём бумажную часть на себя"
      lead="Вы занимаетесь подготовкой к поездке, а мы — документами и записью."
      tinted
    >
      <Grid container spacing={2}>
        {services.map((s, i) => {
          const Icon = icons[i] ?? ExploreOutlined
          return (
            <Grid key={s.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Avatar
                    sx={{
                      bgcolor: 'secondary.main',
                      color: 'secondary.contrastText',
                      mb: 2,
                    }}
                  >
                    <Icon />
                  </Avatar>
                  <Typography variant="h3" gutterBottom>
                    {s.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {s.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          )
        })}
      </Grid>
    </Section>
  )
}
