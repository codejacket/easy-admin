import { useDynamicTheme } from '@easy/composables'
import { storage } from '@easy/utils'
import { setCurrentTimezone } from '@easy/utils'
import { useMediaQuery } from '@vueuse/core'
import { cloneDeep, merge } from 'lodash-es'

import { APP_SETTINGS_KEY } from '@/constants'
import { setLocale } from '@/locales'
import defaultSettings from '@/settings'
import type { AppSettings } from '@/types'

export const useSettingsStore = defineStore('settings', () => {
  const isLight = useMediaQuery('(prefers-color-scheme: light)')
  const initialSettings = merge({}, defaultSettings, storage.local.getItem<AppSettings>(APP_SETTINGS_KEY))
  const settings = reactive<AppSettings>(cloneDeep(initialSettings))

  const light = computed({
    get: () => {
      const mode = settings.system.mode
      return mode === 'auto' ? isLight.value : mode === 'light'
    },
    set: (val) => {
      settings.system.mode = val ? 'light' : 'dark'
    },
  })

  useDynamicTheme(() => {
    return {
      light: light.value,
      theme: settings.theme,
      gray: settings.system.gray,
      colorWeak: settings.system.colorWeak,
    }
  }, {
    styleId: 'hsoj-admin-theme-vars',
    baseColor: {
      light: '#ffffff',
      dark: '#0a0a0a',
    },
    features: {
      gray: true,
      colorWeak: true,
      theme: true,
    }
  })

  watch(() => settings.system.language, setLocale, { immediate: true })
  watch(() => settings.system.timezone, setCurrentTimezone, { immediate: true })

  return {
    settings,
    light,
    // 保存配置
    saveSettings() {
      storage.local.setItem(APP_SETTINGS_KEY, settings)
    },
    // 恢复默认
    resetSettings() {
      storage.local.removeItem(APP_SETTINGS_KEY)
      merge(settings, cloneDeep(initialSettings))
    },
  }
}, {
  persist: {
    storage: sessionStorage,
  },
})
