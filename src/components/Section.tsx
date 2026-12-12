import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

type Props = {
  id: string
  kicker: string
  title: string
  lead?: string
  tinted?: boolean
  maxWidth?: 'md' | 'lg'
  children: ReactNode
}

// Общий каркас секции: надзаголовок, заголовок и подводка.
export function Section({
  id,
  kicker,
  title,
  lead,
  tinted,
  maxWidth = 'lg',
  children,
}: Props) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        py: { xs: 7, md: 12 },
        bgcolor: tinted ? 'action.hover' : 'transparent',
      }}
    >
      <Container maxWidth={maxWidth}>
        <Box sx={{ mb: { xs: 4, md: 6 }, maxWidth: 640 }}>
          <Typography variant="overline" sx={{ color: 'primary.main' }}>
            {kicker}
          </Typography>
          <Typography variant="h2" gutterBottom>
            {title}
          </Typography>
          {lead && (
            <Typography sx={{ color: 'text.secondary' }}>{lead}</Typography>
          )}
        </Box>
        {children}
      </Container>
    </Box>
  )
}
