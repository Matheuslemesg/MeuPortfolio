import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    sectionId?: string
    title?: string
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { sectionId: 'inicio', title: 'Matheus Lemes Guedes — Desenvolvedor C# & Full Stack' },
  },
  {
    path: '/sobre',
    name: 'sobre',
    component: HomeView,
    meta: { sectionId: 'sobre', title: 'Sobre — Matheus Lemes Guedes' },
  },
  {
    path: '/experiencia',
    name: 'experiencia',
    component: HomeView,
    meta: { sectionId: 'experiencia', title: 'Experiência — Matheus Lemes Guedes' },
  },
  {
    path: '/skills',
    name: 'skills',
    component: HomeView,
    meta: { sectionId: 'skills', title: 'Skills — Matheus Lemes Guedes' },
  },
  {
    path: '/projetos',
    name: 'projetos',
    component: HomeView,
    meta: { sectionId: 'projetos', title: 'Projetos — Matheus Lemes Guedes' },
  },
  {
    path: '/projetos/:slug',
    name: 'projeto-detalhe',
    component: HomeView,
    meta: { sectionId: 'projetos', title: 'Projeto — Matheus Lemes Guedes' },
  },
  {
    path: '/formacao',
    name: 'formacao',
    component: HomeView,
    meta: { sectionId: 'formacao', title: 'Formação — Matheus Lemes Guedes' },
  },
  {
    path: '/contato',
    name: 'contato',
    component: HomeView,
    meta: { sectionId: 'contato', title: 'Contato — Matheus Lemes Guedes' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    // Avoid jumping scroll when opening or closing the project modal
    if (
      (to.name === 'projeto-detalhe' && from.name === 'projetos') ||
      (to.name === 'projetos' && from.name === 'projeto-detalhe')
    ) {
      return false
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth'

    const sectionId = to.meta.sectionId
    if (!sectionId || sectionId === 'inicio') {
      return { top: 0, behavior }
    }

    return new Promise((resolve) => {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId)
        if (target) {
          resolve({ el: target, top: 80, behavior })
        } else {
          resolve({ top: 0, behavior })
        }
      }, 40)
    })
  },
})

router.afterEach((to) => {
  if (typeof document !== 'undefined' && to.meta.title) {
    document.title = to.meta.title
  }
})

export default router
