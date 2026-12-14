<script setup lang="ts">
import { LayoutSelect, SettingsDrawer } from '@easy/layouts'
import { EColorPicker } from '@easy/ui'
import { useSettingsStore } from '@store/settings'
import { VueDraggable } from 'vue-draggable-plus'

import SettingItem from './setting-item/index.vue'

const settingsStore = useSettingsStore()
const { settings } = storeToRefs(settingsStore)
</script>

<template>
  <settings-drawer @reset="settingsStore.resetSettings" @save="settingsStore.saveSettings">
    <el-collapse style="border-top: none">
      <!-- 系统 -->
      <el-collapse-item :title="$t('settings.system.title')">
        <layout-select
          v-model="settings.system.layout"
          :options="
            Object.entries($tm('settings.system.children.layout.options')).map(
              ([value, label]) => ({ value, label }),
            )
          "
        />
        <br />
        <setting-item
          is="el-segmented"
          v-model="settings.system.mode"
          :options="Object.keys($tm('settings.system.children.mode.options'))"
          :title="$t('settings.system.children.mode.title')"
        >
          <template #default="{ item }">
            <e-icon :icon="$t(`settings.system.children.mode.options.${item}.icon`)" />
          </template>
        </setting-item>
        <setting-item
          is="el-select"
          v-model="settings.system.size"
          :title="$t('settings.system.children.size.title')"
        >
          <template #prefix>
            <e-icon icon="text-size" />
          </template>
          <el-option
            v-for="(val, key) in $tm('settings.system.children.size.options')"
            :key="key"
            :label="val"
            :value="key"
          />
        </setting-item>
        <setting-item
          is="el-select"
          v-model="settings.system.language"
          :placeholder="$t('settings.system.children.language.placeholder')"
          :title="$t('settings.system.children.language.title')"
        >
          <template #prefix>
            <e-icon icon="translate" />
          </template>
          <el-option
            v-for="(val, key) in $tm('settings.system.children.language.options')"
            :key="key"
            :label="val"
            :value="key"
          />
        </setting-item>
        <setting-item
          is="el-select"
          v-model="settings.system.timezone"
          :placeholder="$t('settings.system.children.timezone.placeholder')"
          :title="$t('settings.system.children.timezone.title')"
        >
          <template #prefix>
            <e-icon icon="earth" />
          </template>
          <el-option
            v-for="(val, key) in $tm('settings.system.children.timezone.options')"
            :key="key"
            :label="val"
            :value="key"
          />
        </setting-item>
        <setting-item
          is="el-select"
          v-model="settings.system.pageAnimateType"
          :placeholder="$t('settings.system.children.page-animate-type.placeholder')"
          :title="$t('settings.system.children.page-animate-type.title')"
        >
          <template #prefix>
            <e-icon icon="ppt" />
          </template>
          <el-option
            v-for="(val, key) in $tm('settings.system.children.page-animate-type.options')"
            :key="key"
            :label="val"
            :value="key"
          />
        </setting-item>
        <setting-item
          is="el-switch"
          v-model="settings.system.dynamicTitle"
          :title="$t('settings.system.children.dynamic-title.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.system.watermark"
          :title="$t('settings.system.children.watermark.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.system.copyright"
          :title="$t('settings.system.children.copyright.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.system.gray"
          :title="$t('settings.system.children.gray.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.system.colorWeak"
          :title="$t('settings.system.children.color-weak.title')"
        />
      </el-collapse-item>
      <!-- 主题 -->
      <el-collapse-item :title="$t('settings.theme.title')">
        <setting-item
          :is="EColorPicker"
          v-model="settings.theme.primary"
          :title="$t('settings.theme.children.primary.title')"
        />
        <setting-item
          :is="EColorPicker"
          v-model="settings.theme.success"
          :title="$t('settings.theme.children.success.title')"
        />
        <setting-item
          :is="EColorPicker"
          v-model="settings.theme.info"
          :title="$t('settings.theme.children.info.title')"
        />
        <setting-item
          :is="EColorPicker"
          v-model="settings.theme.warning"
          :title="$t('settings.theme.children.warning.title')"
        />
        <setting-item
          :is="EColorPicker"
          v-model="settings.theme.danger"
          :title="$t('settings.theme.children.danger.title')"
        />
      </el-collapse-item>
      <!-- 头部 -->
      <el-collapse-item :title="$t('settings.header.title')">
        <setting-item
          is="el-input-number"
          v-model="settings.header.height"
          :max="80"
          :min="40"
          :step="5"
          :title="$t('settings.header.children.height.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.header.fixed"
          :tip="$t('settings.header.children.fixed.tip')"
          :title="$t('settings.header.children.fixed.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.header.showBreadcrumb"
          :title="$t('settings.header.children.show-breadcrumb.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.header.showBreadcrumbIcon"
          :title="$t('settings.header.children.show-breadcrumb-icon.title')"
        />
      </el-collapse-item>
      <!-- 工具栏 -->
      <el-collapse-item :title="$t('settings.nav-toolbar.title')">
        <vue-draggable
          v-model="settings.navToolbar"
          :animation="150"
          ghost-class="ghost"
          handle=".handle-drag"
        >
          <div
            v-for="item in settings.navToolbar"
            :key="item.is"
            class="nav-toolbar-item"
            :class="{ disabled: !item.show }"
          >
            <div class="flex gap-2 items-center">
              <e-icon :class="{ 'handle-drag': item.show }" icon="drag" />
              <e-icon :icon="$t(`settings.nav-toolbar.children.${item.is}.icon`)" />
              <span class="cursor-pointer">
                {{ $t(`settings.nav-toolbar.children.${item.is}.title`) }}
              </span>
            </div>
            <el-switch v-model="item.show" size="small" />
          </div>
        </vue-draggable>
      </el-collapse-item>
      <!-- 标签栏 -->
      <el-collapse-item :title="$t('settings.tabs.title')">
        <setting-item
          is="el-switch"
          v-model="settings.tabs.show"
          :title="$t('settings.tabs.children.show.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.tabs.showIcon"
          :title="$t('settings.tabs.children.show-icon.title')"
        />
        <setting-item
          is="el-input-number"
          v-model="settings.tabs.height"
          :max="60"
          :min="30"
          :step="2"
          :title="$t('settings.tabs.children.height.title')"
        />
        <setting-item
          is="el-select"
          v-model="settings.tabs.style"
          :placeholder="$t('settings.tabs.children.style.placeholder')"
          :title="$t('settings.tabs.children.style.title')"
        >
          <template #prefix>
            <e-icon icon="tag" />
          </template>
          <el-option
            v-for="(val, key) in $tm('settings.tabs.children.style.options')"
            :key="key"
            :label="val"
            :value="key"
          />
        </setting-item>
        <setting-item
          is="el-switch"
          v-model="settings.tabs.draggable"
          :title="$t('settings.tabs.children.draggable.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.tabs.closeByMiddle"
          :title="$t('settings.tabs.children.close-by-middle.title')"
        />
      </el-collapse-item>
      <!-- 侧边栏 -->
      <el-collapse-item :title="$t('settings.sidebar.title')">
        <setting-item
          is="el-input-number"
          v-model="settings.sidebar.width"
          :max="360"
          :min="180"
          :step="5"
          :title="$t('settings.sidebar.children.width.title')"
        />
        <setting-item
          is="el-input-number"
          v-model="settings.sidebar.itemHeight"
          :max="60"
          :min="40"
          :step="2"
          :title="$t('settings.sidebar.children.item-height.title')"
        />
        <setting-item
          is="el-select"
          v-model="settings.sidebar.style"
          :placeholder="$t('settings.sidebar.children.style.placeholder')"
          :title="$t('settings.sidebar.children.style.title')"
        >
          <template #prefix>
            <e-icon icon="tag" />
          </template>
          <el-option
            v-for="(val, key) in $tm('settings.sidebar.children.style.options')"
            :key="key"
            :label="val"
            :value="key"
          />
        </setting-item>
        <setting-item
          is="el-switch"
          v-model="settings.sidebar.dark"
          :tip="$t('settings.sidebar.children.dark.tip')"
          :title="$t('settings.sidebar.children.dark.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.sidebar.followMainBg"
          :tip="$t('settings.sidebar.children.follow-main-bg.tip')"
          :title="$t('settings.sidebar.children.follow-main-bg.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.sidebar.resizable"
          :title="$t('settings.sidebar.children.resizable.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.sidebar.showToolbar"
          :title="$t('settings.sidebar.children.show-toolbar.title')"
        />
        <setting-item
          is="el-switch"
          v-model="settings.sidebar.uniqueOpened"
          :tip="$t('settings.sidebar.children.unique-opened.tip')"
          :title="$t('settings.sidebar.children.unique-opened.title')"
        />
      </el-collapse-item>
    </el-collapse>
  </settings-drawer>
</template>

<style lang="scss" scoped>
.el-collapse {
  :deep(.el-collapse-item__header) {
    padding-right: 0;
    font-size: 14px;
    letter-spacing: 1px;
  }

  :deep(.el-collapse-item__wrap) {
    .el-collapse-item__content {
      padding-bottom: 16px;

      .nav-toolbar-item {
        display: flex;
        justify-content: space-between;
        padding: 4px 8px;
        margin-bottom: 5px;
        color: var(--el-text-color-regular);
        background: var(--el-color-info-light-9);
        border-radius: 4px;

        &:last-child {
          margin-bottom: 0;
        }
      }

      .disabled {
        color: var(--el-text-color-placeholder);
      }

      .ghost {
        opacity: 0;
      }
    }
  }
}
</style>
