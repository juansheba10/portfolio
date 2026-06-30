import { ref, watch } from 'vue'

type Theme = 'light' | 'dark'

const stored = (localStorage.getItem('theme') as Theme | null) ?? null
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const theme = ref<Theme>(stored ?? (prefersDark ? 'dark' : 'light'))

function apply(value: Theme) {
  document.documentElement.classList.toggle('dark', value === 'dark')
}

apply(theme.value)

watch(theme, (value) => {
  apply(value)
  localStorage.setItem('theme', value)
})

export function useTheme() {
  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggle }
}
