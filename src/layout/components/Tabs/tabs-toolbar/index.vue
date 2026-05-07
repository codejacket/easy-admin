<script name="TabsToolbar" setup>
import RefreshButton from '@/components/refresh-button'
import { useAppStoreRefs } from '@store/app'

const { tabFullscreen, isRefresh } = useAppStoreRefs()
</script>

<template>
  <div class="tabs-toolbar">
    <el-tooltip :content="$t('common.refresh')" :show-after="600" effect="light">
      <RefreshButton class="tool-button" text @click="isRefresh = true" />
    </el-tooltip>
    <el-tooltip
      :content="$t(`common.${tabFullscreen ? 'exitFullscreen' : 'fullscreen'}`)"
      :show-after="600"
      effect="light"
    >
      <e-button
        class="tool-button"
        :i="tabFullscreen ? 'fullscreen-exit' : 'fullscreen'"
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
    padding: 5px;
    height: unset;
    margin: 0;
  }
}
</style>
