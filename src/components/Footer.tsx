import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { brand } from '../content'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <Box component="footer">
      <Divider />
      <Container maxWidth="lg" sx={{ py: 3.5 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 0.75, md: 3 }}
          sx={{ color: 'text.secondary', alignItems: { md: 'center' } }}
        >
          <Typography sx={{ color: 'text.primary', fontWeight: 700 }}>
            {brand.name}
          </Typography>
          <Typography variant="body2">© {year}. Все права защищены.</Typography>
          <Typography variant="body2" sx={{ ml: { md: 'auto' } }}>
            Мы не являемся консульством и не гарантируем решение о выдаче визы.
          </Typography>
        </Stack>
      </Container>
    </Box>
  )
}
