<script setup lang="ts" generic="T">
import { ElMenu, ElSubMenu, ElMenuItem, ElMenuItemGroup } from 'element-plus'
import { computed, getCurrentInstance, useTemplateRef, h } from 'vue'

import { createIcon } from '../../../utils'
import type { MenuProps, MenuSlots, MenuItem } from './index'

defineOptions({
  name: 'EMenu',
})

const props = withDefaults(defineProps<MenuProps<T>>(), {
  getMenuItem: (item: any) => {
    const children = item.children
    return {
      type: Array.isArray(children) ? 'sub-menu' : 'menu-item',
      children,
      props: {
        index: item.index,
      },
    } as MenuItem<T>
  },
})

const slots = defineSlots<MenuSlots<T>>()

const compMap = {
  'sub-menu': ElSubMenu,
  'menu-item': ElMenuItem,
  'menu-item-group': ElMenuItemGroup,
}

const menuRef = useTemplateRef<typeof ElMenu>('menuRef')

const ellipsisIcon = computed(() => createIcon(props.ellipsisIcon))

const instance = getCurrentInstance()!
instance.exposed = menuRef

function render(item: T) {
  const scope = props.getMenuItem(item)
  const Comp = compMap[scope.type] ?? ElMenuItem
  const slot = slots[scope.type] ?? slots['menu-item']
  if (Comp === ElMenuItem) {
    return h(Comp as any, scope.props, {
      default: () => slot(scope),
    })
  }
  return h(Comp as any, scope.props, {
    title: () => slot(scope),
    default: () => scope.children?.map(render),
  })
}

function getMenuIndex(item: any, defaultIndex: number) {
  return item.index ?? `menu-${defaultIndex}`
}
</script>

<template>
  <el-menu ref="menuRef" :ellipsis-icon="ellipsisIcon">
    <template v-for="(item, index) in items" :key="getMenuIndex(item, index)">
      <component :is="render(item)" />
    </template>
    <slot name="default" />
  </el-menu>
</template>
