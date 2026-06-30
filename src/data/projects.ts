export interface Project {
  slug: string
  title: string
  description: string
  stack: string[]
  repo?: string
  demo?: string
  /** Path under /src/assets or /public; optional. */
  image?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'portfolio',
    title: 'Developer Portfolio',
    description:
      'This very site — a fast, content-driven portfolio with a markdown blog, built with Vue 3, Vite and Tailwind.',
    stack: ['Vue 3', 'TypeScript', 'Vite', 'Tailwind'],
    repo: 'https://github.com/yourname/portfolio',
    demo: 'https://yourname.dev',
    featured: true,
  },
  {
    slug: 'task-api',
    title: 'Task Manager API',
    description:
      'A REST API for task management with auth, rate limiting and OpenAPI docs. Example placeholder — replace with your work.',
    stack: ['Node.js', 'Express', 'PostgreSQL'],
    repo: 'https://github.com/yourname/task-api',
    featured: true,
  },
  {
    slug: 'weather-cli',
    title: 'Weather CLI',
    description:
      'A small command-line tool that fetches and renders forecasts in the terminal. Placeholder — swap in your own.',
    stack: ['Go', 'Cobra'],
    repo: 'https://github.com/yourname/weather-cli',
  },
]
