import PhoneOutlined from '@mui/icons-material/PhoneOutlined'
import AppBar from '@mui/material/AppBar'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import { contacts } from '../content'

// Нижняя панель с быстрыми действиями — только на телефонах.
export function MobileBar() {
  return (
    <>
      {/* Пустой отступ, чтобы панель не закрывала подвал. */}
      <Toolbar sx={{ display: { md: 'none' }, mb: 'env(safe-area-inset-bottom)' }} />
      <AppBar
        component="div"
        position="fixed"
        color="default"
        elevation={8}
        sx={{
          display: { md: 'none' },
          top: 'auto',
          bottom: 0,
          pb: 'env(safe-area-inset-bottom)',
          bgcolor: 'background.paper',
          backgroundImage: 'none',
        }}
      >
        <Toolbar sx={{ gap: 1.5 }}>
          <Button
            variant="outlined"
            href={contacts.phoneHref}
            startIcon={<PhoneOutlined />}
          >
            Позвонить
          </Button>
          <Button variant="contained" href="#contact" sx={{ flex: 1 }}>
            Оставить заявку
          </Button>
        </Toolbar>
      </AppBar>
    </>
  )
}
