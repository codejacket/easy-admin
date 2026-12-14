<script setup lang="ts">
import { EIcon } from '@easy/ui'
import { ElDropdown, ElDropdownMenu, ElDropdownItem } from '@easy/ui/element-plus'

const timezone = defineModel<string>()

const props = defineProps<{
  options: Record<string, string>
}>()
</script>

<template>
  <el-dropdown class="timezone-select" trigger="click">
    <e-icon :aria-hidden="false" icon="earth" />
    <template #dropdown>
      <el-dropdown-menu>
        <template v-for="(val, key) in options" :key="key">
          <el-dropdown-item
            class="select-item"
            :style="{ color: timezone === key ? 'var(--el-color-primary)' : '' }" 
            @click="timezone = key"
          >
            {{ val }}
            <e-icon v-if="timezone === key" class="ml-5px" icon="right" />
          </el-dropdown-item>
        </template>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style lang="scss" scoped>
.timezone-select {
  font-size: inherit;
  color: inherit;
  cursor: pointer;
}

.select-item {
  justify-content: space-between;
}
</style>