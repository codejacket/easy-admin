import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router'

import Layout from '@/layout/index.vue'

import { beforeEachGuard, afterEachGuard } from './guard'

// 路由模式
const historyCreatorMap = {
  hash: createWebHashHistory,
  history: createWebHistory,
  memory: createMemoryHistory,
}

const router = createRouter({
  history: historyCreatorMap[import.meta.env.VITE_HISTORY_MODE as keyof typeof historyCreatorMap](),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/login/index.vue'),
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/register/index.vue'),
    },
    {
      path: '/401',
      name: '401',
      component: () => import('@/views/401/index.vue'),
    },
    {
      path: '/404',
      name: '404',
      component: () => import('@/views/404/index.vue'),
    },
    {
      path: '',
      name: 'Layout',
      component: Layout,
      children: [],
    },
  ],
})

// 全局捕捉路由异常
let push = router.push
router.push = async function (to) {
  return push.call(this, to).catch(err => err)
}

beforeEachGuard(router)
afterEachGuard(router)

export default router
