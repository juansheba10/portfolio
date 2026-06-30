<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center">
    <p class="font-mono text-6xl font-bold text-indigo-500">404</p>
    <h1 class="mt-4 text-2xl font-bold">Page not found</h1>
    <p class="mt-2 text-slate-600 dark:text-slate-400">
      The page you're looking for doesn't exist or has moved.
    </p>
    <RouterLink
      to="/"
      class="mt-6 rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
    >
      Go home
    </RouterLink>
  </section>
</template>
