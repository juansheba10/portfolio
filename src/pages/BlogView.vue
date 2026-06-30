<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { posts } from '@/data/posts'

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-6 py-16">
    <h1 class="text-3xl font-bold tracking-tight">Blog</h1>
    <p class="mt-2 text-slate-600 dark:text-slate-400">Notes on what I'm learning and building.</p>

    <ul class="mt-10 divide-y divide-slate-200 dark:divide-slate-800">
      <li v-for="post in posts" :key="post.slug" class="py-6">
        <RouterLink :to="`/blog/${post.slug}`" class="group block">
          <time class="font-mono text-xs text-slate-500 dark:text-slate-400">
            {{ formatDate(post.date) }}
          </time>
          <h2 class="mt-1 text-xl font-semibold transition group-hover:text-indigo-500">
            {{ post.title }}
          </h2>
          <p v-if="post.excerpt" class="mt-1 text-slate-600 dark:text-slate-400">
            {{ post.excerpt }}
          </p>
          <ul v-if="post.tags?.length" class="mt-3 flex flex-wrap gap-2">
            <li
              v-for="tag in post.tags"
              :key="tag"
              class="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              #{{ tag }}
            </li>
          </ul>
        </RouterLink>
      </li>
    </ul>

    <p v-if="!posts.length" class="mt-10 text-slate-500">No posts yet — check back soon.</p>
  </section>
</template>
