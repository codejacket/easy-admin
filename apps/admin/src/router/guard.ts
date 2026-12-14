import { forEachTree } from '@easy/utils'
import { useRouteStore } from '@store/route'
import { useTabsStore } from '@store/tabs'
import { useUserStore } from '@store/user'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import type { Router } from 'vue-router'

// 配置NProgress进度条选项 —— 动画效果
NProgress.configure({ speed: 1000, showSpinner: false })

// 白名单
const whiteList = ['/login', '/register']

export function beforeEachGuard(router: Router) {
  router.beforeEach(async (to) => {
    NProgress.start()
    const userStore = useUserStore()

    if (!userStore.isLogin) {
      if (whiteList.includes(to.path)) {
        return
      }
      return `/login?redirect=${to.fullPath}`
    }

    if (to.path === '/login') {
      return { path: '/' }
    }

    const routeStore = useRouteStore()
    if (routeStore.routes.length) {
      return
    }

    try {
      const accessRoutes = await routeStore.loadRoutes()
      // 动态添加可访问路由表
      accessRoutes.forEach(route => router.addRoute('Layout', route))
      router.addRoute('Layout', { path: '/:pathMatch(.*)*', redirect: '404' })
      const tabsStore = useTabsStore()
      forEachTree(accessRoutes, route => {
        if (!Array.isArray(route.children) && route.meta?.affixTab) {
          tabsStore.openTab({
            path: `/${route.path}`,
            name: route.name as string,
            meta: route.meta as any
          })
        }
      })

      const firstTab = tabsStore.tabs[0]
      if (firstTab) {
        return { path: firstTab.data.path, replace: true }
      } else {
        return { ...to, replace: true }
      }
    } catch (err) {
      await userStore.logout()
      EModal.message.error(err)
      return { path: '/' }
    }
  })
}

export function afterEachGuard(router: Router) {
  router.afterEach(() => {
    NProgress.done()
  })
}