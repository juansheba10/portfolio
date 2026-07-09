<script setup lang="ts">
import IconGithub from '~icons/lucide/github'
import IconExternalLink from '~icons/lucide/external-link'
import type { Project } from '@/data/projects'

defineProps<{ project: Project }>()
</script>

<template>
  <article
    class="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
  >
    <div class="flex items-start justify-between gap-3">
      <h3 class="text-lg font-semibold">{{ project.title }}</h3>
      <div class="flex shrink-0 items-center gap-2 text-slate-400">
        <a
          v-if="project.repo"
          :href="project.repo"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${project.title} source`"
          class="transition hover:text-indigo-500"
        >
          <IconGithub class="size-5" />
        </a>
        <a
          v-if="project.demo"
          :href="project.demo"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${project.title} live demo`"
          class="transition hover:text-indigo-500"
        >
          <IconExternalLink class="size-5" />
        </a>
      </div>
    </div>

    <p class="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
      {{ project.description }}
    </p>

    <ul class="mt-4 flex flex-wrap gap-2">
      <li
        v-for="tech in project.stack"
        :key="tech"
        class="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
      >
        {{ tech }}
      </li>
    </ul>
  </article>
</template>
