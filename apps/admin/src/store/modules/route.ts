import { safeJsonParse, TreeUtil } from '@easy/utils'
import Fuse from 'fuse.js'
import { pick, upperFirst, remove, cloneDeep } from 'lodash-es'
import type { RouteRecordRaw } from 'vue-router'

import { getRoutes } from '@/api/route'
import router from '@/router'
import type {
  RouteMeta,
  RawRoute,
  SidebarRoute,
  SearchRouteItem,
  FavoriteRoute,
} from '@/types'

const viewComponentMap = import.meta.glob<{ default: Component }>('@/views/modules/**/index.vue')
const treeUtil = new TreeUtil({ idKey: 'menuId' })

const META_KEYS = [
  'icon', 'title', 'type', 'iframe', 'link', 'noCache',
  'hidden', 'hiddenTab', 'disabled', 'transition',
  'badgeType', 'badgeText', 'badgeColor', 'affixTab',
] as const satisfies ReadonlyArray<keyof RouteMeta>

export const useRouteStore = defineStore('route', () => {
  const routes = ref<RouteRecordRaw[]>([])
  const sidebarRoutes = ref<SidebarRoute[]>([])
  const favoriteRoutes = ref<FavoriteRoute[]>([])

  const searchFuse = computed<Fuse<SearchRouteItem>>(() => {
    const searchPool = treeUtil
      .treeToArray(sidebarRoutes.value, ({ path, query, hasChild, meta }, parentNodes) => {
        return {
          path, query, meta,
          hasChild: hasChild as boolean,
          title: parentNodes
            .map(node => node.meta.title)
            .concat(meta.title)
            .join(' > '),
        }
      })
      .filter((item) => !item.hasChild)
    return new Fuse(searchPool, {
      shouldSort: true,
      threshold: 0.4,
      location: 0,
      distance: 100,
      minMatchCharLength: 1,
      keys: [
        { name: 'title', weight: 0.7 },
        { name: 'path', weight: 0.3 }
      ],
    })
  })

  return {
    routes,
    sidebarRoutes,
    favoriteRoutes,
    searchFuse,
    // 生成路由
    async loadRoutes() {
      const rawRoutes = await getRoutes()
      routes.value = buildRouterRoutes(rawRoutes)
      sidebarRoutes.value = buildSidebarRoutes(rawRoutes)
      return routes.value
    },
    // 搜索路由
    searchRoutes(query: string) {
      if (query[0] !== ' ' && query[0] !== '>') {
        return searchFuse.value.search(query)
      } else {
        return []
      }
    },
    // 跳转路由
    navigate(route: { path: string, query: Record<string, string>, meta: RouteMeta }) {
      const { path, query, meta } = route
      if (meta?.type === 'link') {
        window.open(meta?.link)
      } else {
        router.push({ path, query })
      }
    },
    // 收藏路由
    favorite(route: FavoriteRoute) {
      favoriteRoutes.value.push(route)
    },
    // 取消收藏路由
    unfavorite(path: string) {
      remove(favoriteRoutes.value, route => route.path === path)
    },
  }
}, {
  persist: {
    storage: localStorage,
    pick: ['favoriteRoutes'],
  },
})

function buildRouterRoutes(routes: RawRoute[]): RouteRecordRaw[] {
  return treeUtil.arrayToTree<RawRoute, RouteRecordRaw>(
    cloneDeep(routes).filter(route => route.type !== 'link'),
    (node, parentNodes) => {
      const { path, component, children } = node
      const meta = pick(node, META_KEYS) as RouteMeta
      const name = parentNodes.concat(node).map(n => upperFirst(n.path)).join('')
      if (meta.type === 'catalog') {
        return {
          path,
          meta,
          children: children as unknown as RouteRecordRaw[],
          redirect: '/404',
        }
      } else {
        return {
          path,
          name,
          meta,
          async component() {
            if (meta.type === 'iframe') {
              const iframe = await import('@/layout/components/app-iframe/index.vue')
              return h(iframe.default, { src: meta.iframe })
            } else {
              const view = await loadView(component) as any
              view.default.name = name
              return view
            }
          },
        }
      }
    })
}

function buildSidebarRoutes(routes: RawRoute[]): SidebarRoute[] {
  return treeUtil.arrayToTree<RawRoute, SidebarRoute>(
    cloneDeep(routes.filter(route => !route.hidden)),
    (node, parentNodes) => {
      return {
        menuId: node.menuId,
        path: `/${parentNodes.concat(node).map(n => n.path).join('/')}`,
        query: safeJsonParse(node.query || '{}', {}),
        children: node.children as unknown as SidebarRoute[],
        meta: pick(node, META_KEYS) as RouteMeta,
      }
    })
}

function loadView(componentPath?: string) {
  let views = viewComponentMap[`/src/views/modules/${componentPath}`]
  return views ? views() : import('@/views/404/index.vue')
}
