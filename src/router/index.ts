import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../components/Login.vue')
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../components/homeParts/ContentCom.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/books',
    name: 'BookList',
    component: () => import('../components/book/BookList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/books/:id',
    name: 'BookDetail',
    component: () => import('../components/book/BookDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/chapters',
    name: 'ChapterList',
    component: () => import('../components/chapter/ChapterList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/chapters/:id',
    name: 'ChapterDetail',
    component: () => import('../components/chapter/ChapterDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/operator',
    name: 'Operator',
    component: () => import('../components/operator/Operator.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/posts',
    name: 'Post',
    component: () => import('../components/post/Post.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/reviews',
    name: 'BookReview',
    component: () => import('../components/review/BookReview.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/sign',
    name: 'SignList',
    component: () => import('../components/sign_adaptation/SignList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/adaptation',
    name: 'AdaptationList',
    component: () => import('../components/sign_adaptation/AdaptationList.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/user',
    name: 'UserInfo',
    component: () => import('../components/user/UserInfo.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const userRole = localStorage.getItem('userRole')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if (to.path === '/login' && token) {
    next('/home')
  } else {
    next()
  }
})

export default router
