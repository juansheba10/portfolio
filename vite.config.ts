import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import Markdown from 'unplugin-vue-markdown/vite'
import MarkdownItShiki from '@shikijs/markdown-it'
import Icons from 'unplugin-icons/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    Markdown({
      async markdownItSetup(md) {
        const shiki = await MarkdownItShiki({
          themes: { light: 'github-light', dark: 'github-dark' },
        })
        // @shikijs/markdown-it is typed for markdown-it; the plugin's
        // markdown-exit instance is API-compatible at runtime.
        md.use(shiki as unknown as Parameters<typeof md.use>[0])
      },
    }),
    tailwindcss(),
    Icons({ compiler: 'vue3' }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
