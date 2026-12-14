import type { RawRoute } from '@/types'
import { request } from '@/utils'

/**
 * {
 *   path: 'xxx',            -> 路由地址，如/home。
 *   query: 'xxx',           -> 访问路由的默认传递参数
 *   component: 'xxx',       -> 路由组件路径，对应路径src/xxx/index.vue。
 *   icon: 'xxx',          -> 设置该路由的图标，对应路径src/icons/svg
 *   title: 'xxx',         -> 设置该路由在侧边栏和面包屑中展示的标题
 *   type: 'xxx',          -> 菜单类型（catalog, menu, iframe, link）
 *   iframe: 'xxx',        -> 当type为iframe时，该值为iframe的src地址
 *   link: 'xxx',          -> 当type为link时，该值为link的href地址
 *   affixTab: false,      -> 如果设置为true，则会固定在tabs中(默认 false)
 *   noCache: false,       -> 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
 *   badgeType: 'xxx',     -> 角标类型，可选值：dot, text
 *   badgeText: 'xxx',     -> 角标文本，仅当badgeType为text时有效
 *   badgeColor: 'xxx',    -> 角标样式，可选值：primary, success, warning, danger, info
 *   hidden: false,        -> 当设置true时，该路由不会在侧边栏出现，但仍然可访问。 如401，404等
 *   hiddenTab: false,     -> 当设置true时，该路由不会在面包屑中出现，但仍然可访问
 *   disabled: false,      -> 当设置true 时，该路由不会再出现，也不可访问。后台也会自动过滤disabled为true的路由，所以该设置可忽略
 *   transition: 'xxx'     -> 动画名称，对应路径src/styles/transition
 * }
 */

export function getRoutes() {
  return request.get<RawRoute[]>('/get-routes')
}
