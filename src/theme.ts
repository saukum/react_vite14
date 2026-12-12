import { createTheme, responsiveFontSizes } from '@mui/material/styles'

// Единая тема Material UI. Цвета для светлой и тёмной схем — в colorSchemes.
const base = createTheme({
  cssVariables: { colorSchemeSelector: '[data-theme="%s"]' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#3f51b5' },
        secondary: { main: '#00796b' },
        background: { default: '#f7f8fc', paper: '#ffffff' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#9fa8da' },
        secondary: { main: '#80cbc4' },
        background: { default: '#0f1117', paper: '#181b24' },
      },
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Roboto Variable', Roboto, system-ui, sans-serif",
    h1: { fontWeight: 700, fontSize: '2.75rem', lineHeight: 1.12 },
    h2: { fontWeight: 700, fontSize: '2.25rem', lineHeight: 1.2 },
    h3: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.3 },
    button: { textTransform: 'none', fontWeight: 600 },
    overline: { fontWeight: 700, letterSpacing: '0.12em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
          scrollPaddingTop: 72,
          '@media (prefers-reduced-motion: reduce)': { scrollBehavior: 'auto' },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999 },
        sizeLarge: { minHeight: 52, paddingInline: 28 },
      },
    },
  },
})

export const theme = responsiveFontSizes(base)

// Цвет адресной строки браузера на телефоне.
export const themeColor = { light: '#f7f8fc', dark: '#0f1117' }
