import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import LoginPage from '@/pages/LoginPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import ResidentsPage from '@/pages/ResidentsPage.vue'
import TransactionsPage from '@/pages/TransactionsPage.vue'
import RegistrationPage from '@/pages/RegistrationPage.vue'
import ReportsPage from '@/pages/ReportsPage.vue'
import AnalysisPage from '@/pages/AnalysisPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/dashboard',
    component: DashboardPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/registration',
    component: RegistrationPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/residents',
    component: ResidentsPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/transactions',
    component: TransactionsPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/analysis',
    component: AnalysisPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    component: NotFoundPage,
    meta: { requiresAuth: false }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return '/login'
  }

  if (to.path === '/login' && auth.isLoggedIn) {
    return '/dashboard'
  }
})

export default router
