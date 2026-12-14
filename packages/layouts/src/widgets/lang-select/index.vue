<script lang="ts" setup>
import { EIcon } from '@easy/ui'
import { ElDropdown, ElDropdownMenu, ElDropdownItem } from '@easy/ui/element-plus'

const lang = defineModel<string>()

const props = defineProps<{
  options: Record<string, string>
}>()
</script>

<template>
  <el-dropdown class="lang-select" trigger="click">
    <e-icon :aria-hidden="false" icon="translate" />
    <template #dropdown>
      <el-dropdown-menu>
        <template v-for="(val, key) in options" :key="key">
          <el-dropdown-item
            class="select-item"
            :style="{ color: lang === key ? 'var(--el-color-primary)' : '' }"
            @click="lang = key"
          >
            {{ val }}
            <e-icon v-if="lang === key" class="ml-5px" icon="right" />
          </el-dropdown-item>
        </template>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style lang="scss" scoped>
.lang-select {
  font-size: inherit;
  color: inherit;
  cursor: pointer;
}

.select-item {
  justify-content: space-between;
}
</style>
