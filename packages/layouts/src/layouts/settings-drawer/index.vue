<script setup lang="ts">
import { RefreshButton } from '@easy/components'
import type { Awaitable } from '@easy/types'
import { EButton, EModal, EIcon } from '@easy/ui'
import { withMinDelay } from '@easy/utils'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  title?: string
  onSave?: () => Awaitable<void>
  onReset?: () => Awaitable<void>
}>()

const { t } = useI18n()

async function save() {
  EModal.loading.open(t('saving'))
  await withMinDelay(props.onSave?.(), 800)
  EModal.loading.close()
}

async function reset() {
  EModal.loading.open(t('resetting'))
  await withMinDelay(props.onReset?.(), 800)
  EModal.loading.close()
}
</script>

<template>
  <el-drawer append-to-body class="settings-drawer" size="320">
    <template #header>
      <div class="flex items-center">
        <e-icon icon="setting" />
        <span class="ml-6px">{{ title || t('title') }}</span>
      </div>
    </template>
    <el-scrollbar>
      <slot />
    </el-scrollbar>
    <template #footer>
      <e-button icon="save" plain :t="t('save')" type="primary" @click="save" />
      <refresh-button plain :t="t('reset')" @click="reset" />
    </template>
  </el-drawer>
</template>

<i18n src="./locales/en.json" locale="en" lang="json" />
<i18n src="./locales/zh-CN.json" locale="zh-CN" lang="json" />

<style lang="scss">
.settings-drawer {
  .el-drawer__header {
    padding: 16px;
    margin: 0;
    border-bottom: 1px solid var(--el-border-color);
  }

  .el-drawer__body {
    padding: 0 20px;
  }

  .el-scrollbar {
    overflow: visible;

    .el-scrollbar__bar {
      right: -20px;
      width: 4px;
    }
  }

  .el-drawer__footer {
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    padding: 16px;
    border-top: 1px solid var(--el-border-color);
  }
}
</style>
