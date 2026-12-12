import { useEffect } from 'react'
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import { useColorScheme } from '@mui/material/styles'
import { themeColor } from '../theme'

export function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme()
  // Пока пользователь не выбрал тему сам, mode === 'system'.
  const resolved = (mode === 'system' ? systemMode : mode) ?? 'light'
  const isDark = resolved === 'dark'
  const label = isDark ? 'Включить светлую тему' : 'Включить тёмную тему'

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', themeColor[resolved])
  }, [resolved])

  return (
    <Tooltip title={label}>
      <IconButton
        color="inherit"
        aria-label={label}
        onClick={() => setMode(isDark ? 'light' : 'dark')}
      >
        {isDark ? <LightModeOutlined /> : <DarkModeOutlined />}
      </IconButton>
    </Tooltip>
  )
}
