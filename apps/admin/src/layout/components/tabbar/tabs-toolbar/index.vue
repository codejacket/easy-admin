<script setup lang="ts">
import { RefreshButton } from '@easy/components'
import { useAppStore } from '@store/app'
import { useTabsStore } from '@store/tabs'

import TabsDropdownMenu from '@/layout/components/tabbar/tabs-dropdown-menu/index.vue'

const appStore = useAppStore()
const { tabFullscreen } = storeToRefs(appStore)
const tabsStore = useTabsStore()
</script>

<template>
  <div class="tabs-toolbar">
    <el-dropdown trigger="click">
      <e-button class="tool-button tabs-context-menu-trigger" text>
        <e-icon icon="D" />
      </e-button>
      <template #dropdown>
        <tabs-dropdown-menu :selected-index="tabsStore.activeIndex" />
      </template>
    </el-dropdown>
    <el-tooltip content="刷新全部" effect="light" :show-after="600">
      <refresh-button class="tool-button" text @click="tabsStore.refreshAllTabs" />
    </el-tooltip>
    <el-tooltip
      :content="$t(`common.${tabFullscreen ? 'exit-fullscreen' : 'fullscreen'}`)"
      effect="light"
      :show-after="600"
    >
      <e-button
        class="tool-button"
        :icon="tabFullscreen ? 'fullscreen-exit' : 'fullscreen'"
        text
        @click="tabFullscreen = !tabFullscreen"
      />
    </el-tooltip>
  </div>
</template>

<style lang="scss" scoped>
.tabs-toolbar {
  display: flex;
  align-items: center;
  padding: 0 8px;

  .tool-button {
    height: unset;
    padding: 5px;
    margin: 0;

    &.tabs-context-menu-trigger {
      svg {
        transition: transform 0.3s;
      }

      &[aria-expanded='true'] {
        svg {
          transform: rotate(180deg);
        }
      }
    }
  }
}
</style>
