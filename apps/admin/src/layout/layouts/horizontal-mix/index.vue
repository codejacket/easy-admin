<script setup lang="ts">
import { findNode } from '@easy/utils'
import { useAppStore } from '@store/app'
import { useRouteStore } from '@store/route'
import { useSettingsStore } from '@store/settings'
import { whenever } from '@vueuse/core'

import AppLogo from '@/layout/components/app-logo/index.vue'
import AppMain from '@/layout/components/app-main/index.vue'
import AppMenu from '@/layout/components/app-menu/index.vue'
import Navbar from '@/layout/components/navbar/index.vue'
import Sidebar from '@/layout/components/sidebar/index.vue'
import Tabbar from '@/layout/components/tabbar/index.vue'
import type { SidebarRoute } from '@/types'

const route = useRoute()

const { tabFullscreen } = storeToRefs(useAppStore())
const { settings, light } = storeToRefs(useSettingsStore())
const routeStore = useRouteStore()
const { sidebarRoutes } = storeToRefs(useRouteStore())

const collapse = ref(false)
const subMenu = ref<SidebarRoute | null>(null)

whenever(() => sidebarRoutes.value.find(item => item.path === route.matched[1]?.path), (newVal) => {
  subMenu.value = newVal
})

function handleClick(route: SidebarRoute) {
  const targetRoute = Array.isArray(route.children)
    ? findNode(route.children, node => !Array.isArray(node.children))
    : route
  if (route.meta.type === 'link') {
    subMenu.value = route
  }
  if (targetRoute) {
    routeStore.navigate(targetRoute)
  }
}
</script>

<template>
  <el-container class="horizontal-mix-layout">
    <el-header>
      <navbar :height="tabFullscreen ? 0 : settings.header.height">
        <app-logo class="logo-container" />
        <app-menu :collapse="false" :items="subMenu?.children" mode="horizontal" />
      </navbar>
    </el-header>
    <el-container>
      <el-aside>
        <sidebar
          class="sidebar"
          :collapse="collapse || tabFullscreen" 
          :collapse-width="tabFullscreen ? 0 : 54"
          :dark="settings.sidebar.dark && light"
          :footer-height="50"
          :min-width="80"
          :resizable="false"
          :width="80">
          <template #footer>
            <e-icon
              class="sidebar-tool"
              :icon="collapse ? 'preview-disable' : 'preview-open'"
              @click="collapse = !collapse"
            />
          </template>
          <el-menu :default-active="$route.matched[1]?.path">
            <el-menu-item
              v-for="item in sidebarRoutes"
              :key="item.path"
              :index="item.path"
              @click="handleClick(item)">
              <e-icon v-if="item.meta.icon" :icon="item.meta.icon" />
              <span v-if="!collapse">{{ item.meta.title }}</span>
            </el-menu-item>
          </el-menu>
        </sidebar>
      </el-aside>
      <el-main class="flex flex-col">
        <tabbar v-if="settings.tabs.show && settings.header.fixed" />
        <el-scrollbar>
          <tabbar v-if="settings.tabs.show && !settings.header.fixed" />
          <app-main />
        </el-scrollbar>
      </el-main>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.horizontal-mix-layout.el-container {
  width: 100vw;
  height: 100vh;
  background: var(--base-bg);

  .el-header {
    z-index: 9;
    height: auto;

    .logo-container {
      flex-shrink: 0;
      height: 100%;
      margin: 0 30px;
    }

    .el-menu {
      width: 100%;
      height: 100%;
      border-bottom: none;
    }
  }

  .el-container {
    min-height: 0;
  }

  .el-aside {
    z-index: 8;
    width: auto;

    .sidebar {
      :deep(.sidebar-footer) {
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: center;
        justify-content: center;
      }

      :deep(.el-menu-item) {
        flex-direction: column;
        gap: 4px;
        align-items: center;
        justify-content: center;
        padding: 0 12px;
        margin-bottom: 6px;

        span {
          font-size: smaller;
          line-height: normal;
        }
      }
    }
  }
}
</style>
