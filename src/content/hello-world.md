---
title: Building This Portfolio with Vue 3
date: 2026-06-30
excerpt: A quick tour of how this site is put together — Vue 3, Vite, Tailwind, and a markdown-powered blog.
tags: [vue, vite, tailwind]
---

# Building This Portfolio with Vue 3

Welcome to my first post! This blog is powered by plain markdown files that
get compiled to Vue components at build time.

## How posts work

Each `.md` file in `src/content` becomes a route automatically. Frontmatter at
the top supplies the title, date, excerpt and tags:

```ts
const modules = import.meta.glob('../content/*.md', { eager: true })
```

Code blocks get syntax highlighting from [Shiki](https://shiki.style):

```vue
<script setup lang="ts">
import { posts } from '@/data/posts'
</script>
```

## What's next

Replace this file with your own writing, drop new `.md` files alongside it,
and they'll show up on the blog index — newest first.
