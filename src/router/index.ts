import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomeView.vue'),
    meta: { title: 'Home' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/pages/ProjectsView.vue'),
    meta: { title: 'Projects' },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('@/pages/BlogView.vue'),
    meta: { title: 'Blog' },
  },
  {
    path: '/blog/:slug',
    name: 'blog-post',
    component: () => import('@/pages/BlogPostView.vue'),
    props: true,
    meta: { title: 'Post' },
  },
  {
    path: '/resume',
    name: 'resume',
    component: () => import('@/pages/ResumeView.vue'),
    meta: { title: 'Resume' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundView.vue'),
    meta: { title: 'Not Found' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

const SITE_NAME = 'Juan Sebastián Soto'
router.afterEach((to) => {
  const title = to.meta.title as string | undefined
  document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME
})

export default router
