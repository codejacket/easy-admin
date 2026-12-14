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
import type { SidebarRoute } from '@/types'

const appStore = useAppStore()
const { tabFullscreen } = storeToRefs(appStore)
const routeStore = useRouteStore()
const { sidebarRoutes } = storeToRefs(useRouteStore())
const { settings, light } = storeToRefs(useSettingsStore())

const collapse = ref(false)
const subMenu = ref<SidebarRoute | null>(null)
const fixSubMenu = ref(false)

function handleClick(route: SidebarRoute) {
  subMenu.value = route
  if (route.meta.type !== 'catalog') {
    routeStore.navigate(route)
  } else {
    appStore.collapse = false
  }
}

function handleMouseleave(e: MouseEvent) {
  if (e.layerX > 0 && !fixSubMenu.value) {
    subMenu.value = null
  }
}
</script>

<template>
  <el-container class="vertical-mix-layout">
    <el-aside class="aside">
      <sidebar
        class="sidebar"
        :collapse="collapse || tabFullscreen"
        :collapse-width="tabFullscreen ? 0 : 54"
        :dark="settings.sidebar.dark && light"
        :footer-height="80"
        :min-width="80"
        :resizable="false"
        :width="80"
      >
        <template #header>
          <app-logo collapse />
        </template>
        <template #footer>
          <e-icon
            class="sidebar-tool"
            :icon="collapse ? 'preview-disable' : 'preview-open'"
            @click="collapse = !collapse"
          />
          <hamburger v-model="appStore.collapse" />
        </template>
        <el-menu :default-active="`/${$route.path.split('/')[1]}`">
          <el-menu-item
            v-for="item in sidebarRoutes"
            :key="item.path"
            :index="item.path"
            @click="handleClick(item)"
          >
            <e-icon v-if="item.meta.icon" :icon="item.meta.icon" />
            <span v-if="!collapse">{{ item.meta.title }}</span>
          </el-menu-item>
        </el-menu>
      </sidebar>
    </el-aside>
    <el-container>
      <el-aside class="sub-aside" :style="{ position: fixSubMenu ? 'relative' : 'absolute' }">
        <sidebar
          class="sidebar-submenu"
          :collapse="!subMenu?.children || tabFullscreen || appStore.collapse"
          :collapse-width="0"
          :dark="settings.sidebar.followMainBg && settings.sidebar.dark"
          :show-footer="false"
          @mouseleave="handleMouseleave"
        >
          <template #header>
            <h2>{{ $t('system.title') }}</h2>
            <e-icon
              :class="{ 'pin-fixed': fixSubMenu }"
              :icon="fixSubMenu ? 'pin-fixed' : 'pin'"
              @click="fixSubMenu = !fixSubMenu"
            />
          </template>
          <app-menu :items="subMenu?.children" />
        </sidebar>
      </el-aside>
      <e-scope>
        <template #['header']>
          <navbar :height="tabFullscreen ? 0 : settings.header.height">
            <hamburger v-model="appStore.collapse" class="mx-15px" />
            <breadcrumb v-if="settings.header.showBreadcrumb" :show-icon="settings.header.showBreadcrumbIcon" />
          </navbar>
          <tabbar v-if="settings.tabs.show" />
        </template>
        <template #default="{ header }">
          <el-container>
            <el-header>
              <component :is="header" v-if="settings.header.fixed" />
            </el-header>
            <el-main>
              <el-scrollbar>
                <component :is="header" v-if="!settings.header.fixed" />
                <app-main />
              </el-scrollbar>
            </el-main>
          </el-container>
        </template>
      </e-scope>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.vertical-mix-layout.el-container {
  width: 100vw;
  height: 100vh;
  background: var(--base-bg);

  .el-aside.aside {
    z-index: 2002;
    display: flex;
    width: auto;
    box-shadow: 1px 0 6px rgb(0 0 0 / 10%);

    .sidebar {
      border-color: rgb(128 128 128 / 30%);
      border-radius: 0;

      :deep(.sidebar-header) {
        display: flex;
        align-items: center;
        justify-content: center;
      }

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

  .el-container {
    .sub-aside {
      z-index: 2001;
      width: auto;
      height: 100%;
      overflow: visible;

      .sidebar-submenu {
        flex-shrink: 0;
        transition: 0.28s;

        :deep(.sidebar-header) {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: auto;
          margin: 0 16px;
          overflow: hidden;

          h2 {
            overflow: hidden;
            font-size: 16px;
            font-weight: 700;
            color: var(--el-color-primary);
            white-space: nowrap;
            cursor: pointer;
          }

          svg {
            color: #808080;
            cursor: pointer;

            &:hover {
              color: var(--el-color-primary);
            }

            &.pin-fixed {
              color: var(--el-color-primary);
            }
          }
        }
      }
    }

    .el-header {
      height: auto;
    }
  }
}
</style>
