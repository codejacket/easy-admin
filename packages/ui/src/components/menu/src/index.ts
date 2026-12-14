import type { VNode } from 'vue'

export type MenuType = 'sub-menu' | 'menu-item' | 'menu-item-group'

export interface MenuItem<T> {
  type: MenuType
  children?: T[]
  props: {
    index: string
    [key: string]: any
  }
  [key: string]: any
}

export interface MenuProps<T> {
  active?: string
  items?: T[]
  ellipsisIcon?: string
  getMenuItem?: (item: T) => MenuItem<T>
}

export interface MenuSlots<T> {
  'sub-menu': (item: MenuItem<T>) => VNode
  'menu-item': (item: MenuItem<T>) => VNode
  'menu-item-group': (item: MenuItem<T>) => VNode
  'default': () => VNode
}