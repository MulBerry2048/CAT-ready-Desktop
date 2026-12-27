import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/words', name: 'words', component: () => import('../views/WordBench.vue') },
  { path: '/practice', name: 'practice', component: () => import('../views/Practice.vue') },
  { path: '/exam', name: 'exam', component: () => import('../views/Exam.vue') },
  { path: '/mistakes', name: 'mistakes', component: () => import('../views/Mistakes.vue') },
  { path: '/dashboard', name: 'dashboard', component: () => import('../views/Dashboard.vue') },
  { path: '/settings', name: 'settings', component: () => import('../views/Settings.vue') }
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes
})
