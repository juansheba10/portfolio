<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import IconSun from '~icons/lucide/sun'
import IconMoon from '~icons/lucide/moon'
import IconX from '~icons/lucide/x'
import IconMenu from '~icons/lucide/menu'
import { useTheme } from '@/composables/useTheme'

const { theme, toggle } = useTheme()
const open = ref(false)

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
  { to: '/resume', label: 'Resume' },
]
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/80"
  >
    <nav class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
      <RouterLink to="/" class="text-lg font-bold tracking-tight">
        Juan<span class="text-indigo-500">Soto</span>
      </RouterLink>

      <div class="flex items-center gap-1">
        <ul class="hidden items-center gap-1 sm:flex">
          <li v-for="link in links" :key="link.to">
            <RouterLink
              :to="link.to"
              class="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              active-class="text-indigo-600 dark:text-indigo-400"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>

        <button
          type="button"
          class="rounded-md p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`"
          @click="toggle"
        >
          <component :is="theme === 'dark' ? IconSun : IconMoon" class="size-5" />
        </button>

        <button
          type="button"
          class="rounded-md p-2 text-slate-600 transition hover:bg-slate-100 sm:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Toggle menu"
          @click="open = !open"
        >
          <component :is="open ? IconX : IconMenu" class="size-5" />
        </button>
      </div>
    </nav>

    <ul v-if="open" class="border-t border-slate-200 px-6 py-2 sm:hidden dark:border-slate-800">
      <li v-for="link in links" :key="link.to">
        <RouterLink
          :to="link.to"
          class="block rounded-md px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300"
          active-class="text-indigo-600 dark:text-indigo-400"
          @click="open = false"
        >
          {{ link.label }}
        </RouterLink>
      </li>
    </ul>
  </header>
</template>
