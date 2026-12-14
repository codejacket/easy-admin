<script setup lang="ts">
import { MenuBadge } from '@easy/layouts'
import { useAppStore } from '@store/app'
import { useSettingsStore } from '@store/settings'

import type { SidebarRoute } from '@/types'

const props = withDefaults(
  defineProps<{
    items?: SidebarRoute[]
    showBadge?: boolean
  }>(),
  {
    items: () => [],
    showBadge: false,
  },
)

const router = useRouter()
const { collapse } = storeToRefs(useAppStore())
const { settings } = storeToRefs(useSettingsStore())

function getMenuItem(item: SidebarRoute) {
  const type = Array.isArray(item.children) ? 'sub-menu' : 'menu-item'
  const ps = {
    type,
    children: item.children,
    props: {
      index: item.path,
    },
    meta: item.meta,
  } as any
  if (type === 'menu-item') {
    ps.props.onClick = () => {
      const { path, query, meta } = item
      if (meta?.type === 'link') {
        window.open(meta?.link)
      } else {
        router.push({ path, query })
      }
    }
  }
  return ps
}
</script>

<template>
  <e-menu :collapse="collapse" :collapse-transition="false" :default-active="$route.path" :get-menu-item="getMenuItem"
    :items="items" :unique-opened="settings.sidebar.uniqueOpened">
    <template #menu-item="{ meta }">
      <slot :meta="meta">
        <e-icon class="mr-6px" :icon="meta.icon" />
        <span>{{ meta.title }}</span>
      </slot>
      <menu-badge v-if="showBadge && meta.badgeType" :color="meta.badgeColor" :text="meta.badgeText"
        :type="meta.badgeType" />
    </template>
  </e-menu>
</template>
