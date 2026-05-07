<script name="AppMain" setup>
import { useAppStoreRefs } from '@store/app'
import { useSettingsStoreRefs } from '@store/settings'
import { useTabsStoreRefs } from '@store/tabs'

const { isRefresh } = useAppStoreRefs()
const { system } = useSettingsStoreRefs()
const { cachesTabs } = useTabsStoreRefs()

watch(isRefresh, async val => {
  if (val) {
    // 延迟刷新，避免刷新时页面闪烁
    let t = 0
    await new Promise(res => setTimeout(res, t))
    await nextTick()
    isRefresh.value = false
  }
})
</script>

<template>
  <section class="app-main">
    <router-view v-slot="{ Component, route }">
      <transition :name="route.meta?.transition || system.pageAnimateType || ''" mode="out-in">
        <keep-alive v-if="!isRefresh" :include="cachesTabs">
          <component :is="Component" :key="route.path" />
        </keep-alive>
      </transition>
    </router-view>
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
