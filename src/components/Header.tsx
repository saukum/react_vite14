import { useState } from 'react'
import Close from '@mui/icons-material/Close'
import Menu from '@mui/icons-material/Menu'
import Public from '@mui/icons-material/Public'
import AppBar from '@mui/material/AppBar'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import useScrollTrigger from '@mui/material/useScrollTrigger'
import { brand, contacts, navLinks } from '../content'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 })
  const close = () => setOpen(false)

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={scrolled ? 3 : 0}
      sx={{ bgcolor: 'background.paper', backgroundImage: 'none' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <Box
            component="a"
            href="#top"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              mr: 'auto',
              color: 'text.primary',
              textDecoration: 'none',
            }}
          >
            <Avatar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
              <Public />
            </Avatar>
            <Box>
              <Typography sx={{ fontWeight: 700, lineHeight: 1.15 }}>
                {brand.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {brand.tagline}
              </Typography>
            </Box>
          </Box>

          <Box
            component="nav"
            aria-label="Основное меню"
            sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}
          >
            {navLinks.map((link) => (
              <Button key={link.href} color="inherit" href={link.href}>
                {link.label}
              </Button>
            ))}
          </Box>

          <Button
            href={contacts.phoneHref}
            sx={{ display: { xs: 'none', lg: 'inline-flex' }, ml: 1 }}
          >
            {contacts.phone}
          </Button>

          <ThemeToggle />

          <IconButton
            color="inherit"
            aria-label="Открыть меню"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            sx={{ display: { md: 'none' } }}
          >
            <Menu />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        slotProps={{ paper: { sx: { width: 'min(320px, 85vw)' } } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton aria-label="Закрыть меню" onClick={close}>
            <Close />
          </IconButton>
        </Box>
        <Divider />
        <List component="nav" aria-label="Мобильное меню">
          {navLinks.map((link) => (
            <ListItemButton
              key={link.href}
              component="a"
              href={link.href}
              onClick={close}
              sx={{ py: 1.75, px: 3 }}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ display: 'grid', gap: 1.5, p: 3, mt: 'auto' }}>
          <Button variant="contained" size="large" href="#contact" onClick={close}>
            Оставить заявку
          </Button>
          <Button size="large" href={contacts.phoneHref}>
            {contacts.phone}
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  )
}
