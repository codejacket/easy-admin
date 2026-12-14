import { useTabs } from '@easy/composables'

import router from '@/router'
import type { TabRoute } from '@/types'

export const useTabsStore = defineStore('tabs', () => {
  const tabsHook = useTabs<TabRoute>({
    getter: {
      getPath: (tab) => tab.path,
      getName: (tab) => tab.name,
      isAffix: (tab) => Boolean(tab.meta?.affixTab),
      isHidden: (tab) => Boolean(tab.meta?.hiddenTab),
      isCache: (tab) => !tab.meta.noCache,
    },
    redirect: async (nextTab) => {
      await router.push(nextTab.data.path || '/')
    }
  })

  return {
    ...tabsHook,
  }
}, {
  persist: {
    storage: sessionStorage,
    pick: ['tabs'],
  }
})
