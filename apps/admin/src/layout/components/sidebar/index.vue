<script setup lang="ts">
import { Sidebar } from '@easy/layouts'
import { useSettingsStore } from '@store/settings'

const props = defineProps<{
  dark?: boolean
}>()

const { settings } = storeToRefs(useSettingsStore())
</script>

<template>
  <sidebar
    v-model:width="settings.sidebar.width"
    class="sidebar"
    :class="[settings.sidebar.style, { 'dark-sidebar': dark }]"
    :header-height="settings.header.height"
    :resizable="settings.sidebar.resizable"
    :show-footer="settings.sidebar.showToolbar"
  >
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
  </sidebar>
</template>

<style lang="scss" scoped>
.sidebar {
  color: var(--sidebar-text-color);
  background: var(--sidebar-menu-bg);
  border-radius: 0 6px 6px 0;
  filter: drop-shadow(1px 0 6px rgb(0 0 0 / 8%));

  :deep(.el-menu) {
    --el-menu-bg-color: var(--sidebar-menu-bg);
    --el-menu-border-color: var(--sidebar-menu-bg);
    --el-menu-hover-bg-color: var(--sidebar-menu-bg-hover);
    --el-menu-text-color: var(--sidebar-text-color);
    --el-menu-active-color: var(--el-color-primary);
    --el-menu-item-height: v-bind('`${settings.sidebar.itemHeight}px`');
    --el-menu-sub-item-height: v-bind('`${settings.sidebar.itemHeight - 6}px`');

    .el-menu {
      --el-menu-bg-color: var(--sidebar-sub-menu-bg);
      --el-menu-hover-bg-color: var(--sidebar-sub-menu-bg-hover);
    }

    .is-active {
      &.el-sub-menu > .el-sub-menu__title {
        color: var(--el-color-primary);
      }

      &.el-menu-item {
        background: hsl(
          var(--el-color-primary-h) calc(var(--el-color-primary-s) * 1%)
            calc(var(--el-color-primary-l) * 1%) / 8%
        );

        svg {
          color: var(--el-color-primary);
        }
      }
    }

    span {
      display: inline-block;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  :deep(.sidebar-tool) {
    font-size: 20px;
    cursor: pointer;
    border-radius: 1px;
    transition: all 0.1s cubic-bezier(0.645, 0.045, 0.355, 1);

    &:hover {
      background: rgb(128 128 128 / 12.2%);
      box-shadow: 0 0 0 6px rgb(128 128 128 / 12.2%);
    }
  }
}

.light .sidebar.dark-sidebar {
  --sidebar-menu-bg: hsl(0deg 0% 14%);
  --sidebar-menu-bg-hover: hsl(0deg 0% 12%);
  --sidebar-sub-menu-bg: hsl(0deg 0% 10%);
  --sidebar-sub-menu-bg-hover: hsl(0deg 0% 8%);
  --sidebar-text-color: hsl(0deg 0% 85%);
}
</style>
