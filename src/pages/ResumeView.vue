<script setup lang="ts">
import { Icon } from '@iconify/vue'

const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Acme Corp',
    period: '2023 — Present',
    points: [
      'Led development of a high-throughput data pipeline serving 10M+ events/day.',
      'Mentored two junior engineers and drove adoption of TypeScript across teams.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Startup Inc',
    period: '2020 — 2023',
    points: [
      'Built and shipped the company\'s public REST API and developer docs.',
      'Reduced p95 latency by 40% through query optimization and caching.',
    ],
  },
]

const education = [
  { degree: 'B.S. Computer Science', school: 'State University', period: '2016 — 2020' },
]
</script>

<template>
  <section class="mx-auto max-w-3xl px-6 py-16">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Resume</h1>
        <p class="mt-2 text-slate-600 dark:text-slate-400">
          A summary of my experience. Prefer the PDF?
        </p>
      </div>
      <a
        href="/resume.pdf"
        download
        class="inline-flex shrink-0 items-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        <Icon icon="lucide:download" class="size-4" />
        Download
      </a>
    </div>

    <div class="mt-12 space-y-12">
      <div>
        <h2 class="text-sm font-semibold tracking-widest text-indigo-500 uppercase">Experience</h2>
        <ol class="mt-6 space-y-8">
          <li v-for="job in experience" :key="job.role">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="text-lg font-semibold">{{ job.role }} · {{ job.company }}</h3>
              <span class="font-mono text-xs text-slate-500 dark:text-slate-400">
                {{ job.period }}
              </span>
            </div>
            <ul class="mt-3 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-400">
              <li v-for="(point, i) in job.points" :key="i">{{ point }}</li>
            </ul>
          </li>
        </ol>
      </div>

      <div>
        <h2 class="text-sm font-semibold tracking-widest text-indigo-500 uppercase">Education</h2>
        <ol class="mt-6 space-y-4">
          <li v-for="edu in education" :key="edu.degree" class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="text-lg font-semibold">{{ edu.degree }} · {{ edu.school }}</h3>
            <span class="font-mono text-xs text-slate-500 dark:text-slate-400">{{ edu.period }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
