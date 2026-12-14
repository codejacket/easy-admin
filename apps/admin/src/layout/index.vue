<script setup lang="ts">
import { useAppStore } from '@store/app'
import { useSettingsStore } from '@store/settings'
import { useMediaQuery } from '@vueuse/core'
import { kebabCase } from 'lodash-es'

import SettingsDrawer from './components/settings-drawer/index.vue'

const layoutModules = import.meta.glob('./layouts/*/index.vue')

const isMobile = useMediaQuery('(min-width: 320px) and (max-width: 480px)')
const isDesktop = useMediaQuery('(min-width: 769px)')
const { showSettings } = storeToRefs(useAppStore())
const { settings, light } = storeToRefs(useSettingsStore())

const watermarkStyle = computed(() => {
  return {
    color: light.value ? '#00000026' : '#ffffff26',
    fontStyle: 'italic',
  }
})

const layout = computed(() => {
  if (isMobile.value) {
    return getLayout('Mobile')
  } else if (isDesktop.value) {
    return getLayout(settings.value.system.layout)
  }
})

function getLayout(type: string) {
  for (const path in layoutModules) {
    const layout = path.split('/').at(-2)
    if (kebabCase(layout) === kebabCase(type)) {
      return defineAsyncComponent(layoutModules[path] as () => Promise<Component>)
    }
  }
}
</script>

<template>
  <el-watermark
    :content="settings.system.watermark ? $t('system.watermark') : null"
    :font="watermarkStyle"
    :z-index="9999"
  >
    <component :is="layout" />
    <settings-drawer v-model="showSettings" />
  </el-watermark>
</template>
