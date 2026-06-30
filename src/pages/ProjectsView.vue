<script setup lang="ts">
import { computed, ref } from 'vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects } from '@/data/projects'

const allTags = computed(() => {
  const set = new Set<string>()
  projects.forEach((p) => p.stack.forEach((t) => set.add(t)))
  return ['All', ...Array.from(set).sort()]
})

const active = ref('All')
const filtered = computed(() =>
  active.value === 'All'
    ? projects
    : projects.filter((p) => p.stack.includes(active.value)),
)
</script>

<template>
  <section class="mx-auto max-w-5xl px-6 py-16">
    <h1 class="text-3xl font-bold tracking-tight">Projects</h1>
    <p class="mt-2 text-slate-600 dark:text-slate-400">
      Things I've built. Filter by technology below.
    </p>

    <div class="mt-6 flex flex-wrap gap-2">
      <button
        v-for="tag in allTags"
        :key="tag"
        type="button"
        class="rounded-full px-3 py-1 text-sm font-medium transition"
        :class="
          active === tag
            ? 'bg-indigo-600 text-white'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
        "
        @click="active = tag"
      >
        {{ tag }}
      </button>
    </div>

    <div class="mt-8 grid gap-5 sm:grid-cols-2">
      <ProjectCard v-for="project in filtered" :key="project.slug" :project="project" />
    </div>
  </section>
</template>
