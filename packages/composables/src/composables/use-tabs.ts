import type { Awaitable } from '@easy/types'
import { merge } from 'lodash-es'
import { computed, ref, nextTick } from 'vue'
import type { Ref } from 'vue'

export interface Tab<T> {
  version: number
  refreshing: boolean
  activeSeq: number
  affix: boolean
  data: T
}

export interface TabGetter<T> {
  getPath: (tab: T) => string
  getName: (tab: T) => string
  isAffix: (tab: T) => boolean
  isHidden: (tab: T) => boolean
  isCache: (tab: T) => boolean
}

export interface UseTabsOptions<T> {
  getter: TabGetter<T>
  redirect: (nextTab: Tab<T>, nextIndex: number) => Awaitable<void>
  nextTabIndex?: (tabs: Tab<T>[]) => number
  insertIndex?: (tabs: Tab<T>[]) => number
}

export function useTabs<T>(options: UseTabsOptions<T>) {
  const defaultOptions = {
    getter: {},
    nextTabIndex: (tabs: Tab<T>[]) => {
      if (tabs.length === 0) {
        return -1
      }
      return tabs.reduce((maxIdx, item, idx, list) => {
        return item.activeSeq > list[maxIdx]!.activeSeq ? idx : maxIdx
      }, 0)
    },
    insertIndex: (_tabs: Tab<T>[]) => {
      return activeIndex.value + 1
    }
  }
  const { getter, redirect, nextTabIndex, insertIndex } = merge({}, defaultOptions, options)

  let activeSeq = 0

  const tabs: Ref<Tab<T>[]> = ref([])
  const redirecting = ref(false)
  const refreshingAll = ref(false)

  const activeIndex = computed(() => {
    return redirecting.value ? -1 : nextTabIndex(tabs.value)
  })

  const cacheNames = computed(() => {
    return tabs.value
      .filter((tab, index) => {
        const isRefreshing = tab.refreshing || refreshingAll.value
        const isInactive = activeIndex.value !== index
        return getter.isCache?.(tab.data) && !(isRefreshing && isInactive)
      }).map(tab => getter.getName(tab.data))
  })

  function findTab(path: string) {
    return tabs.value.find(t => getter.getPath(t.data) === path)
  }

  function openTab(tab: T) {
    if (getter.isHidden(tab)) {
      return
    }
    const existingTab = findTab(getter.getPath(tab))
    if (existingTab) {
      existingTab.activeSeq = ++activeSeq
    } else {
      const index = insertIndex(tabs.value)
      tabs.value.splice(index, 0, {
        version: 0,
        refreshing: false,
        activeSeq: ++activeSeq,
        affix: getter.isAffix?.(tab),
        data: JSON.parse(JSON.stringify(tab))
      })
    }
  }

  async function closeTabs(condition: (tab: T, index: number) => boolean) {
    const oldActiveIndex = activeIndex.value
    for (let i = tabs.value.length - 1; i >= 0; i--) {
      const tab = tabs.value[i]!
      const isAffix = tab.affix || getter.isAffix?.(tab.data)
      if (condition(tab.data, i) && !isAffix) {
        if (i === oldActiveIndex) {
          redirecting.value = true
        }
        tabs.value.splice(i, 1)
      }
    }
    try {
      if (redirecting.value) {
        const nextIndex = nextTabIndex(tabs.value)
        const nextTab = tabs.value[nextTabIndex(tabs.value)]!
        await redirect(nextTab, nextIndex)
      }
    } finally {
      redirecting.value = false
    }
  }

  async function closeTab(index: number) {
    await closeTabs((_, i) => i === index)
  }

  async function closeAll() {
    await closeTabs(() => true)
  }

  async function closeOthers(index: number) {
    await closeTabs((_, i) => i !== index)
  }

  async function closeLeft(index: number) {
    await closeTabs((_, i) => i < index)
  }

  async function closeRight(index: number) {
    await closeTabs((_, i) => i > index)
  }

  function closable(condition: (i: number) => Boolean) {
    return tabs.value.some((t, i) => condition(i) && !(getter.isAffix(t.data) || t.affix))
  }

  async function refreshTab(path: string) {
    for (let i = 0; i < tabs.value.length; i++) {
      const t = tabs.value[i]!
      if (getter.getPath(t.data) === path) {
        t.refreshing = true
        if (i === activeIndex.value) {
          t.version++
        } else {
          await nextTick()
          t.refreshing = false
        }
        return
      }
    }
  }

  function refreshDone(path: string) {
    const t = findTab(path)
    if (t) {
      t.refreshing = false
    }
  }

  async function refreshAllTabs() {
    refreshingAll.value = true
    for (let i = 0; i < tabs.value.length; i++) {
      if (i === activeIndex.value) {
        tabs.value[i]!.version++
        return
      }
    }
    await nextTick()
    refreshingAll.value = false
  }

  return {
    tabs,
    activeIndex,
    cacheNames,
    findTab,
    openTab,
    closeTabs,
    closeTab,
    closeAll,
    closeOthers,
    closeLeft,
    closeRight,
    closable,
    refreshTab,
    refreshDone,
    refreshAllTabs,
  }
}
