<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import IconArrowLeft from '~icons/lucide/arrow-left'
import { getPost } from '@/data/posts'

const props = defineProps<{ slug: string }>()
const post = computed(() => getPost(props.slug))

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
</script>

<template>
  <article v-if="post" class="mx-auto max-w-3xl px-6 py-16">
    <RouterLink
      to="/blog"
      class="inline-flex items-center gap-1 text-sm font-medium text-indigo-500 hover:underline"
    >
      <IconArrowLeft class="size-4" />
      Back to blog
    </RouterLink>

    <header class="mt-6">
      <time class="font-mono text-xs text-slate-500 dark:text-slate-400">
        {{ formatDate(post.date) }}
      </time>
    </header>

    <div
      class="prose prose-slate mt-4 max-w-none dark:prose-invert prose-pre:rounded-lg prose-pre:border prose-pre:border-slate-200 dark:prose-pre:border-slate-800"
    >
      <component :is="post.component" />
    </div>
  </article>

  <section v-else class="mx-auto max-w-3xl px-6 py-24 text-center">
    <h1 class="text-2xl font-bold">Post not found</h1>
    <RouterLink to="/blog" class="mt-4 inline-block text-indigo-500 hover:underline">
      ← Back to blog
    </RouterLink>
  </section>
</template>
