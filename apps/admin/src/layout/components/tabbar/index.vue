<script setup lang="ts">
import type { Nullable } from '@easy/types'
import type { DropdownInstance } from '@easy/ui/element-plus'
import { useSettingsStore } from '@store/settings'
import { useTabsStore } from '@store/tabs'
import { useDraggable } from 'vue-draggable-plus'
import type { UseDraggableReturn } from 'vue-draggable-plus'

import TabLink from './tab-link/index.vue'
import TabsDropdownMenu from './tabs-dropdown-menu/index.vue'
import TabsToolbar from './tabs-toolbar/index.vue'

const tabsStore = useTabsStore()
const { tabs } = storeToRefs(tabsStore)
const { settings } = storeToRefs(useSettingsStore())

const route = useRoute()

const tabsRef = useTemplateRef('tabsRef')
const tabRefs = useTemplateRef('tab')
const scrollbarRef = useTemplateRef('scrollbarRef')
const dropdownRef = useTemplateRef<DropdownInstance>('dropdownRef')

const selectedTabIndex = ref<Nullable<number>>(null)

const position = ref({
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
} as DOMRect)

const triggerRef = ref({
  getBoundingClientRect: () => position.value,
})

let draggableInstance: UseDraggableReturn | null

onMounted(() => {
  draggableInstance = useDraggable(scrollbarRef.value?.wrapRef.firstChild, tabs, {
    animation: 150,
    disabled: !settings.value.tabs.draggable,
    ghostClass: 'ghost',
  })
  draggableInstance.start()
})

watch(route, (route) => {
  if (route.path !== '/') {
    tabsStore.openTab({
      path: route.path,
      name: route.name as string,
      meta: route.meta as any,
    })
    moveToCurrentTab()
  }
})

watch(
  () => settings.value.tabs.draggable,
  (val) => {
    draggableInstance?.option?.('disabled', !val)
  },
)

async function moveToCurrentTab() {
  await nextTick()
  const activeIdx = tabsStore.activeIndex
  const wrapRef = scrollbarRef.value?.wrapRef
  const currentTab = tabRefs.value?.[activeIdx]?.$el
  if (!currentTab) return
  const tabSpace = 4
  const scrollbarWidth = scrollbarRef.value?.$el.offsetWidth
  const paddingLeft = tabRefs.value?.[activeIdx - 1]?.$el?.offsetWidth + 2 * tabSpace
  const paddingRight = tabRefs.value?.[activeIdx + 1]?.$el?.offsetWidth + 2 * tabSpace
  const left = currentTab.offsetLeft - wrapRef.scrollLeft
  const offsetLeft = left - paddingLeft
  const offsetRight = left + currentTab.offsetWidth - scrollbarWidth + paddingRight
  if (activeIdx === 0) {
    wrapRef.scrollLeft = 0
  } else if (activeIdx === tabs.value.length - 1) {
    wrapRef.scrollLeft = wrapRef.scrollWidth - scrollbarWidth
  } else if (offsetLeft < 0) {
    wrapRef.scrollLeft += offsetLeft
  } else if (offsetRight > 0) {
    wrapRef.scrollLeft += offsetRight
  }
}

function openMenu(index: number, e: MouseEvent) {
  if (!tabsRef.value) return
  position.value = DOMRect.fromRect({
    x: e.clientX,
    y: e.clientY,
  })
  dropdownRef.value?.handleOpen()
  selectedTabIndex.value = index
}
</script>

<template>
  <div
    ref="tabsRef"
    class="tabs-container"
    :class="settings.tabs.style"
    :style="{ height: `${settings.tabs.height}px` }"
  >
    <el-scrollbar ref="scrollbarRef" class="tabs-scrollbar">
      <transition-group name="tabs-list">
        <tab-link
          v-for="(tab, index) in tabs"
          :key="index"
          ref="tab"
          :close-by-middle="settings.tabs.closeByMiddle"
          :draggable="settings.tabs.draggable"
          :loading="tab.refreshing"
          :route="tab.data"
          :show-close="!tab.affix && !tab.data.meta.affixTab"
          :show-icon="settings.tabs.showIcon"
          @close="tabsStore.closeTab(index)"
          @contextmenu.prevent="openMenu(index, $event)"
        />
      </transition-group>
    </el-scrollbar>
    <tabs-toolbar />
  </div>
  <el-dropdown
    ref="dropdownRef"
    placement="bottom-start"
    :popper-options="{
      modifiers: [{ name: 'offset', options: { offset: [0, 0] } }],
    }"
    :show-arrow="false"
    trigger="contextmenu"
    :virtual-ref="triggerRef"
    virtual-triggering
  >
    <template #dropdown>
      <tabs-dropdown-menu :selected-index="selectedTabIndex || 0" />
    </template>
  </el-dropdown>
</template>

<style lang="scss" scoped>
.tabs-container {
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 34px;
  background: var(--tabs-bg);

  .tabs-scrollbar {
    height: inherit;
    white-space: nowrap;

    :deep(.el-scrollbar__bar) {
      bottom: 0;
    }

    :deep(.el-scrollbar__wrap) {
      height: inherit;

      .el-scrollbar__view {
        display: flex;
        gap: 4px;
        align-items: end;
        height: inherit;
      }
    }
  }
}

.tabs-list {
  &-enter-active,
  &-leave-active {
    transition: 0.3s;
  }

  &-enter-from,
  &-leave-to {
    opacity: 0;
  }
}
</style>
