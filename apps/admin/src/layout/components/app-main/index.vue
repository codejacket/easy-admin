<script setup lang="ts">
import { PageView } from '@easy/layouts'
import { useAppStore } from '@store/app'
import { useSettingsStore } from '@store/settings'
import { useTabsStore } from '@store/tabs'
import type { RouteLocationNormalizedLoadedGeneric } from 'vue-router'

const { tabFullscreen } = storeToRefs(useAppStore())
const { settings } = storeToRefs(useSettingsStore())
const tabsStore = useTabsStore()
const { cacheNames } = storeToRefs(tabsStore)

const mainHeight = computed(() => {
  const headerHeight = Number(!tabFullscreen.value) * settings.value.header.height
  const tabsHeight = Number(settings.value.tabs.show) * settings.value.tabs.height
  return `calc(100vh - ${headerHeight + tabsHeight}px)`
})

function handleMounted(path: string) {
  tabsStore.refreshDone(path)
}

function getName(route: RouteLocationNormalizedLoadedGeneric) {
  return tabsStore.findTab(route.path)?.data?.name || typeof route.name === 'string'
    ? (route.name as string)
    : route.path
}

function getTransitionName(route: RouteLocationNormalizedLoadedGeneric) {
  return (route.meta?.transition as string) || settings.value.system.pageAnimateType || ''
}

function getVersion(path: string) {
  return tabsStore.findTab(path)?.version || 0
}
</script>

<template>
  <section class="app-main" :style="{ '--main-height': mainHeight }">
    <page-view
      :get-name="getName"
      :get-transition-name="getTransitionName"
      :get-version="getVersion"
      :include-names="settings.tabs.show ? cacheNames : []"
      @mounted="handleMounted"
    />
  </section>
</template>

<style lang="scss" scoped>
.app-main {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: var(--main-height);
  background: var(--base-bg);
}
</style>
