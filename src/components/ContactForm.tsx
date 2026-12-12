import { useState } from 'react'
import type { FormEvent } from 'react'
import MailOutlined from '@mui/icons-material/MailOutlined'
import PhoneOutlined from '@mui/icons-material/PhoneOutlined'
import PlaceOutlined from '@mui/icons-material/PlaceOutlined'
import ScheduleOutlined from '@mui/icons-material/ScheduleOutlined'
import Send from '@mui/icons-material/Send'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Container from '@mui/material/Container'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemAvatar from '@mui/material/ListItemAvatar'
import ListItemText from '@mui/material/ListItemText'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { contacts, destinations } from '../content'

type Props = {
  country: string
  onCountryChange: (country: string) => void
}

const info = [
  {
    icon: PhoneOutlined,
    label: 'Телефон',
    value: contacts.phone,
    href: contacts.phoneHref,
  },
  {
    icon: MailOutlined,
    label: 'Email',
    value: contacts.email,
    href: `mailto:${contacts.email}`,
  },
  { icon: PlaceOutlined, label: 'Адрес', value: contacts.address },
  { icon: ScheduleOutlined, label: 'Режим работы', value: contacts.hours },
]

export function ContactForm({ country, onCountryChange }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [agree, setAgree] = useState(false)

  // Сервера у сайта нет: заявка уходит через почтовый клиент пользователя.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = `Заявка на визу${country ? `: ${country}` : ''}`
    const body = [
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Направление: ${country || 'не выбрано'}`,
      comment ? `Комментарий: ${comment}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:${contacts.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <Box component="section" id="contact" sx={{ py: { xs: 7, md: 12 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="overline" sx={{ color: 'primary.main' }}>
              Контакты
            </Typography>
            <Typography variant="h2" gutterBottom>
              Оставьте заявку
            </Typography>
            <Typography sx={{ color: 'text.secondary' }}>
              Расскажите, куда и когда планируете поездку. Мы свяжемся с вами и
              бесплатно подскажем, с чего начать.
            </Typography>

            <List sx={{ mt: 2 }}>
              {info.map(({ icon: Icon, label, value, href }) => (
                <ListItem key={label} disableGutters>
                  <ListItemAvatar>
                    <Avatar
                      sx={{ bgcolor: 'action.selected', color: 'primary.main' }}
                    >
                      <Icon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={label}
                    secondary={
                      href ? (
                        <Link href={href} underline="hover">
                          {value}
                        </Link>
                      ) : (
                        value
                      )
                    }
                    slotProps={{
                      primary: { variant: 'caption', color: 'text.secondary' },
                      secondary: { variant: 'body1', color: 'text.primary' },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={4} sx={{ p: { xs: 2.5, sm: 4 } }}>
              <Stack component="form" spacing={2.5} onSubmit={handleSubmit}>
                <TextField
                  label="Ваше имя"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <TextField
                  label="Телефон"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+7 ___ ___ __ __"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <TextField
                  select
                  label="Направление"
                  name="country"
                  value={country}
                  onChange={(e) => onCountryChange(e.target.value)}
                  slotProps={{
                    select: { displayEmpty: true },
                    inputLabel: { shrink: true },
                  }}
                >
                  <MenuItem value="">Пока не выбрал(а)</MenuItem>
                  {destinations.map((d) => (
                    <MenuItem key={d.name} value={d.name}>
                      {d.name}
                    </MenuItem>
                  ))}
                  <MenuItem value="Другая страна">Другая страна</MenuItem>
                </TextField>
                <TextField
                  label="Комментарий"
                  name="comment"
                  placeholder="Цель поездки, желаемые даты, вопросы"
                  multiline
                  minRows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      required
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                    />
                  }
                  label="Согласен(на) на обработку персональных данных"
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<Send />}
                >
                  Отправить заявку
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', textAlign: 'center' }}
                >
                  Откроется ваша почтовая программа с готовым письмом.
                </Typography>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
