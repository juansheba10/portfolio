<script setup lang="ts">
import { RouterLink } from 'vue-router'
import IconFileText from '~icons/lucide/file-text'
import IconChevronRight from '~icons/lucide/chevron-right'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects } from '@/data/projects'

const featured = projects.filter((p) => p.featured)
const skills = [
  'JavaScript / TypeScript',
  'Vue',
  'React / Next.js',
  'Java / Spring Boot',
  'Ruby on Rails',
  'Golang',
  'Docker / CI-CD',
  'Pentesting / SOC',
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="mx-auto max-w-5xl px-6 pt-20 pb-12">
    <p class="font-mono text-sm text-indigo-500">Hi, my name is</p>
    <h1 class="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Juan Sebastián Soto.</h1>
    <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-500 sm:text-5xl dark:text-slate-400">
      I build secure software for the web.
    </h2>
    <p class="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-400">
      I'm a software engineer working across the stack — Vue and React on the
      front end; Java, Rails and Go on the back — with a Master's in
      Cybersecurity and day-to-day experience in a SOC.
    </p>
    <div class="mt-8 flex flex-wrap gap-3">
      <RouterLink
        to="/projects"
        class="rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        View my work
      </RouterLink>
      <RouterLink
        to="/resume"
        class="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold transition hover:border-indigo-400 hover:text-indigo-500 dark:border-slate-700"
      >
        <IconFileText class="size-4" />
        Resume
      </RouterLink>
    </div>
  </section>

  <!-- About -->
  <section id="about" class="mx-auto max-w-5xl px-6 py-12">
    <h2 class="text-2xl font-bold">About me</h2>
    <div class="mt-6 grid gap-8 sm:grid-cols-3">
      <div class="space-y-4 text-slate-600 sm:col-span-2 dark:text-slate-400">
        <p>
          I'm Juan Sebastián Soto Fernández, a full-stack developer working in a
          cybersecurity-focused environment — building applications for threat
          detection and real-time data processing by day, and analyzing security
          events as a SOC analyst. Most of my professional work is open source:
          I contribute daily to the
          <a
            href="https://github.com/redBorder"
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium text-indigo-500 hover:underline"
            >redBorder platform</a
          >, with hundreds of public commits across its services, cookbooks and
          web UI. I hold a Master's in Cybersecurity and enjoy CTF challenges,
          and my background in journalism keeps my documentation sharp. Outside
          work I build personal projects — like a nutrition and training tracker
          with an AI assistant — to keep learning in public.
        </p>
        <p>Here are a few technologies I've been working with recently:</p>
        <ul class="grid grid-cols-2 gap-2 font-mono text-sm">
          <li v-for="skill in skills" :key="skill" class="flex items-center gap-2">
            <IconChevronRight class="size-4 text-indigo-500" />
            {{ skill }}
          </li>
        </ul>
      </div>
      <div
        class="aspect-square w-full max-w-xs rounded-xl border border-slate-200 bg-gradient-to-br from-indigo-100 to-slate-100 dark:border-slate-800 dark:from-indigo-950 dark:to-slate-900"
        aria-hidden="true"
      />
    </div>
  </section>

  <!-- Featured projects -->
  <section class="mx-auto max-w-5xl px-6 py-12">
    <div class="flex items-end justify-between">
      <h2 class="text-2xl font-bold">Featured projects</h2>
      <RouterLink to="/projects" class="text-sm font-medium text-indigo-500 hover:underline">
        View all →
      </RouterLink>
    </div>
    <div class="mt-6 grid gap-5 sm:grid-cols-2">
      <ProjectCard v-for="project in featured" :key="project.slug" :project="project" />
    </div>
  </section>
  </div>
</template>
