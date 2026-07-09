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
    slug: 'redborder',
    title: 'redBorder Platform (professional)',
    description:
      'Open-source network visibility and cybersecurity platform I work on daily at Redborder. My contributions are public: 160+ merged pull requests and ~500 commits across the manager services, Chef cookbooks, web UI, Logstash pipelines and SELinux policies.',
    stack: ['Ruby', 'Chef', 'Logstash', 'Linux'],
    repo: 'https://github.com/redBorder',
    demo: 'https://www.redborder.com',
    featured: true,
  },
  {
    slug: 'ownhealthyapp',
    title: 'OwnHealthyApp',
    description:
      'Personal nutrition and training tracker: weekly meal plans driven by day-type calorie targets, a shared recipe catalog, auto-generated shopping lists, weight and workout tracking, and an AI assistant that can read and modify the plan with user confirmation.',
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind'],
    repo: 'https://github.com/juansheba10/OwnHealthyApp',
    featured: true,
  },
  {
    slug: 'rick-and-morty-bank-api',
    title: 'Rick and Morty Bank — Backend',
    description:
      'A Java banking system built with Spring Boot. Supports multiple account types and user roles (admins, account holders, third parties) with account management, transaction handling, interest calculation, and secure authentication.',
    stack: ['Java', 'Spring Boot'],
    repo: 'https://github.com/juansheba10/RickAndMortyBank',
  },
  {
    slug: 'rick-and-morty-bank-web',
    title: 'Rick and Morty Bank — Web',
    description:
      'Vue frontend for the bank: social login via Supabase auth, deposits, withdrawals and transfers between users, loan payments, and real-time notifications on account changes.',
    stack: ['Vue', 'JavaScript', 'Supabase'],
    repo: 'https://github.com/juansheba10/Rick-and-Morty-Bank',
  },
  {
    slug: 'portfolio',
    title: 'Developer Portfolio',
    description:
      'This very site — a fast, content-driven portfolio with a markdown-powered blog and dark mode, built with Vue 3, Vite and Tailwind CSS v4.',
    stack: ['Vue', 'TypeScript', 'Vite', 'Tailwind'],
    repo: 'https://github.com/juansheba10/portfolio',
  },
  {
    slug: 'fullstackopen',
    title: 'Full Stack Open 2023',
    description:
      "Coursework and exercises from the University of Helsinki's Full Stack Open program: React, Node.js/Express, REST APIs, and testing.",
    stack: ['JavaScript', 'React', 'Node.js'],
    repo: 'https://github.com/juansheba10/FullStackOpen2023',
  },
]
