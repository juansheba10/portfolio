import type { Component } from 'vue'

export interface PostFrontmatter {
  title: string
  date: string
  excerpt?: string
  tags?: string[]
}

export interface Post extends PostFrontmatter {
  slug: string
  component: Component
}

/**
 * Eagerly import every markdown file in /src/content as a Vue component.
 * unplugin-vue-markdown exposes frontmatter as a named `frontmatter` export.
 */
const modules = import.meta.glob<{
  default: Component
  frontmatter: PostFrontmatter
}>('../content/*.md', { eager: true })

export const posts: Post[] = Object.entries(modules)
  .map(([path, mod]) => {
    const slug = path.split('/').pop()!.replace(/\.md$/, '')
    return { slug, component: mod.default, ...mod.frontmatter }
  })
  .sort((a, b) => +new Date(b.date) - +new Date(a.date))

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}
