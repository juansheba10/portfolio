<script setup lang="ts">
import { Icon } from '@iconify/vue'

const socials = [
  { icon: 'lucide:github', href: 'https://github.com/juansheba10', label: 'GitHub' },
  {
    icon: 'lucide:linkedin',
    href: 'https://www.linkedin.com/in/juan-sebasti%C3%A1n-soto-fern%C3%A1ndez-b7ab401b3/',
    label: 'LinkedIn',
  },
  // To publish an email address, add:
  // { icon: 'lucide:mail', href: 'mailto:...', label: 'Email' },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200 dark:border-slate-800">
    <div
      class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row dark:text-slate-400"
    >
      <p>© {{ year }} Juan Sebastián Soto Fernández. Built with Vue + Vite.</p>
      <div class="flex items-center gap-3">
        <a
          v-for="s in socials"
          :key="s.label"
          :href="s.href"
          :aria-label="s.label"
          target="_blank"
          rel="noopener noreferrer"
          class="transition hover:text-indigo-500"
        >
          <Icon :icon="s.icon" class="size-5" />
        </a>
      </div>
    </div>
  </footer>
</template>
