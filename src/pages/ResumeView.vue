<script setup lang="ts">
import IconDownload from '~icons/lucide/download'

const summary =
  'Full-stack developer with hands-on experience in cybersecurity-focused environments, combining software engineering with a Master’s in Cybersecurity. Proficient in Ruby on Rails, Java (Spring), Golang, React and Vue.js, with practical experience in penetration testing, threat analysis and CTF challenges.'

const experience = [
  {
    role: 'Software Developer',
    company: 'Redborder',
    period: 'Feb 2023 — Present',
    points: [
      'Developed full-stack solutions in a cybersecurity-focused environment: secure, scalable applications for threat detection, system integrity and real-time data processing.',
      'Built and maintained web applications with Ruby on Rails and Java; dynamic UIs with React and Vue.js.',
      'Contributed to backend microservices in Golang and Java, with unit testing in JUnit.',
      'Standardized dev and deployment workflows with Docker; managed code review and CI/CD with Git, GitHub and GitLab in Agile/Scrum sprints.',
      'Contributions are public: 160+ merged pull requests and ~500 commits across the open-source redBorder platform (github.com/redBorder).',
    ],
  },
  {
    role: 'SOC Analyst',
    company: 'Redborder',
    period: 'Oct 2023 — Present',
    points: [
      'Monitored and analyzed security events with SIEM tools, triaging threats and anomalies in real time.',
      'Conducted incident response: threat containment, root-cause analysis and post-incident reporting.',
      'Performed vulnerability assessments and worked with dev teams to embed security best practices into the SDLC.',
    ],
  },
  {
    role: 'ENS Implementation Specialist',
    company: 'Redborder',
    period: 'Nov 2025 — Present',
    points: [
      'Led the technical implementation of security controls under Spain’s Esquema Nacional de Seguridad (ENS), targeting ALTA category certification.',
      'Produced mandatory compliance documentation: security policies, hardening guides and risk treatment plans.',
      'Coordinated with internal teams and external auditors on non-conformities and corrective action plans.',
    ],
  },
  {
    role: 'Full-Stack Developer (Bootcamp)',
    company: 'Ironhack',
    period: '2022',
    points: [
      'Designed a RESTful banking API in Java + Spring: authentication, account management and secure transaction handling with layered architecture.',
      'Built TaskApp, a task-management web app with full CRUD, categories and filtering — Vue.js, Tailwind CSS and Supabase.',
    ],
  },
]

const education = [
  {
    degree: 'M.Sc. Cybersecurity',
    school: 'Immune Institute, Madrid',
    period: '2024 — 2025',
  },
  {
    degree: 'Certificate of Higher Education, Journalism',
    school: 'Universidad Arturo Michelena',
    period: '2014 — 2018',
  },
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
        <IconDownload class="size-4" />
        Download
      </a>
    </div>

    <p class="mt-8 text-slate-600 dark:text-slate-400">{{ summary }}</p>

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
