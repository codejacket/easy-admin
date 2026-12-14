
export type RouteType = 'catalog' | 'menu' | 'iframe' | 'link'

export interface RouteMeta {
  icon?: string
  title: string
  type?: RouteType
  iframe?: string
  link?: string
  noCache?: boolean
  hidden?: boolean
  hiddenTab?: boolean
  disabled?: boolean
  transition?: string
  badgeType?: string
  badgeText?: string
  badgeColor?: string
  affixTab?: boolean
  [key: string | symbol]: unknown
}

export interface RawRoute extends RouteMeta {
  menuId: number | string
  path: string
  component?: string
  query?: string
  children?: RawRoute[]
}

/** 侧边栏路由 */
export interface SidebarRoute {
  path: string
  query: Record<string, string>
  meta: RouteMeta
  [key: string]: unknown
  children?: SidebarRoute[]
}

/** 搜索池条目 */
export interface SearchRouteItem {
  path: string
  query: Record<string, string>
  hasChild: boolean
  meta: RouteMeta
  title: string
}

/** 收藏路由 */
export interface FavoriteRoute {
  path: string
  query?: Record<string, string>
  meta: RouteMeta
}

export interface TabRoute {
  path: string
  name: string
  meta: RouteMeta
  [key: string]: any
}
