<script setup lang="ts">
import { useAppStore } from '@store/app'
import { useRouteStore } from '@store/route'
import { useSettingsStore } from '@store/settings'

import AppLogo from '@/layout/components/app-logo/index.vue'
import AppMain from '@/layout/components/app-main/index.vue'
import AppMenu from '@/layout/components/app-menu/index.vue'
import Navbar from '@/layout/components/navbar/index.vue'
import Tabbar from '@/layout/components/tabbar/index.vue'

const { tabFullscreen } = storeToRefs(useAppStore())
const { settings } = storeToRefs(useSettingsStore())
const { sidebarRoutes } = storeToRefs(useRouteStore())
</script>

<template>
  <el-container class="horizontal-layout">
    <e-scope>
      <template #['header']>
        <navbar :height="tabFullscreen ? 0 : settings.header.height">
          <app-logo class="logo-container" />
          <app-menu :collapse="false" :items="sidebarRoutes" mode="horizontal" />
        </navbar>
        <tabbar v-if="settings.tabs.show" />
      </template>
      <template #default="{ header }">
        <el-header v-if="settings.header.fixed">
          <component :is="header" />
        </el-header>
        <el-main>
          <el-scrollbar>
            <el-header v-if="!settings.header.fixed">
              <component :is="header" />
            </el-header>
            <app-main />
          </el-scrollbar>
        </el-main>
      </template>
    </e-scope>
  </el-container>
</template>

<style lang="scss" scoped>
.horizontal-layout.el-container {
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  background: var(--base-bg);

  .el-header {
    height: auto;

    .logo-container {
      flex-shrink: 0;
      height: 100%;
      margin-right: 30px;
      margin-left: 30px;
    }

    .el-menu {
      width: 100%;
      height: 100%;
      border-bottom: none;
    }
  }
}
</style>
