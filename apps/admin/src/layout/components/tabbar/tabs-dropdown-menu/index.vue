<script setup lang="ts">
import { useTabsStore } from '@store/tabs'

const props = defineProps<{
  selectedIndex: number
}>()

const tabsStore = useTabsStore()

const selectedTab = computed(() => tabsStore.tabs[props.selectedIndex])

function refreshTab() {
  if (selectedTab.value && !selectedTab.value.refreshing) {
    tabsStore.refreshTab(selectedTab.value?.data.path)
  }
}

function toggleAffix() {
  tabsStore.tabs[props.selectedIndex]!.affix = !tabsStore.tabs[props.selectedIndex]?.affix
}
</script>

<template>
  <el-dropdown-menu>
    <el-dropdown-item :disabled="selectedTab?.refreshing" @click="refreshTab">
      {{ $t('common.refresh') }}
      <template #icon>
        <e-icon icon="refresh" />
      </template>
    </el-dropdown-item>
    <el-dropdown-item v-if="!selectedTab?.data.meta.affixTab" @click="toggleAffix">
      {{ $t(`common.${selectedTab?.affix ? 'unpin' : 'pin'}`) }}
      <template #icon>
        <e-icon :icon="selectedTab?.affix ? 'pin' : 'pin-fixed'" />
      </template>
    </el-dropdown-item>
    <el-dropdown-item
      v-if="tabsStore.closable((i) => i === selectedIndex)"
      @click="tabsStore.closeTab(selectedIndex)"
    >
      {{ $t('common.close-current') }}
      <template #icon>
        <e-icon icon="wrong" />
      </template>
    </el-dropdown-item>
    <el-dropdown-item
      v-if="tabsStore.closable((i) => i !== selectedIndex)"
      @click="tabsStore.closeOthers(selectedIndex)"
    >
      {{ $t('common.close-others') }}
      <template #icon>
        <e-icon icon="wrong" />
      </template>
    </el-dropdown-item>
    <el-dropdown-item
      v-if="tabsStore.closable((i) => i < selectedIndex)"
      @click="tabsStore.closeLeft(selectedIndex)"
    >
      {{ $t('common.close-left') }}
      <template #icon>
        <e-icon icon="arrow-L" />
      </template>
    </el-dropdown-item>
    <el-dropdown-item
      v-if="tabsStore.closable((i) => i > selectedIndex)"
      @click="tabsStore.closeRight(selectedIndex)"
    >
      {{ $t('common.close-right') }}
      <template #icon>
        <e-icon icon="arrow-R" />
      </template>
    </el-dropdown-item>
    <el-dropdown-item v-if="tabsStore.closable((_) => true)" @click="tabsStore.closeAll()">
      {{ $t('common.close-all') }}
      <template #icon>
        <e-icon icon="circle-wrong" />
      </template>
    </el-dropdown-item>
  </el-dropdown-menu>
</template>
