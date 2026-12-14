<script setup lang="ts">
import { Breadcrumb, Hamburger } from '@easy/layouts'
import { useAppStore } from '@store/app'
import { useRouteStore } from '@store/route'
import { useSettingsStore } from '@store/settings'

import AppLogo from '@/layout/components/app-logo/index.vue'
import AppMain from '@/layout/components/app-main/index.vue'
import AppMenu from '@/layout/components/app-menu/index.vue'
import Navbar from '@/layout/components/navbar/index.vue'
import Sidebar from '@/layout/components/sidebar/index.vue'
import Tabbar from '@/layout/components/tabbar/index.vue'

const { collapse, tabFullscreen } = storeToRefs(useAppStore())
const { sidebarRoutes } = storeToRefs(useRouteStore())
const { settings, light } = storeToRefs(useSettingsStore())
</script>

<template>
  <el-container class="vertical-layout">
    <el-aside>
      <sidebar 
        class="sidebar" 
        :collapse="collapse || tabFullscreen"
        :collapse-width="tabFullscreen ? 0 : 54"
        :dark="settings.sidebar.dark && light">
        <template #header>
          <app-logo :collapse="collapse" />
        </template>
        <template #footer>
          <hamburger v-model="collapse" />
        </template>
        <app-menu :items="sidebarRoutes" show-badge />
      </sidebar>
    </el-aside>
    <el-main class="flex flex-col">
      <e-scope>
        <template #['header']>
          <navbar :height="tabFullscreen ? 0 : settings.header.height">
            <hamburger v-model="collapse" class="mx-15px" />
            <breadcrumb v-if="settings.header.showBreadcrumb" :show-icon="settings.header.showBreadcrumbIcon" />
          </navbar>
          <tabbar v-if="settings.tabs.show" />
        </template>
        <template #default="{ header }">
          <component :is="header" v-if="settings.header.fixed" />
          <el-scrollbar>
            <component :is="header" v-if="!settings.header.fixed" />
            <app-main />
          </el-scrollbar>
        </template>
      </e-scope>
    </el-main>
  </el-container>
</template>

<style lang="scss" scoped>
.vertical-layout.el-container {
  width: 100vw;
  height: 100vh;
  background: var(--base-bg);

  .el-aside {
    z-index: 9;
    width: auto;
    overflow: visible;

    .sidebar {
      :deep(.sidebar-header) {
        display: flex;
        align-items: center;
        justify-content: center;
      }

      :deep(.sidebar-footer) {
        display: flex;
        align-items: center;
        padding: 0 16px;
      }
    }
  }
}
</style>
