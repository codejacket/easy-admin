<script setup lang="ts">
import { Hamburger } from '@easy/layouts'
import { useRouteStore } from '@store/route'
import { useUserStore } from '@store/user'

import AppLogo from '@/layout/components/app-logo/index.vue'
import AppMain from '@/layout/components/app-main/index.vue'
import AppMenu from '@/layout/components/app-menu/index.vue'
import Sidebar from '@/layout/components/sidebar/index.vue'
import Tabbar from '@/layout/components/tabbar/index.vue'
import { useAppStore } from '@/store/modules/app'

import MobileSearch from './mobile-search.vue'

const { tabFullscreen } = storeToRefs(useAppStore())
const { sidebarRoutes } = storeToRefs(useRouteStore())
const { userInfo } = storeToRefs(useUserStore())

const showSidebar = ref(false)
</script>

<template>
  <el-container>
    <el-header>
      <div class="navbar-container" :style="{ height: `${tabFullscreen ? 0 : 50}px` }">
        <div class="left-side">
          <hamburger v-model="showSidebar" class="mx-15px" />
        </div>
        <div class="right-side">
          <mobile-search />
        </div>
      </div>
      <tabbar />
    </el-header>
    <el-main>
      <el-scrollbar>
        <app-main />
      </el-scrollbar>
      <el-drawer v-model="showSidebar" body-class="p-0" direction="ltr" :size="200" :with-header="false">
        <sidebar class="sidebar" :resizable="false" :width="200">
          <template #header>
            <app-logo />
          </template>
          <template #footer>
            <div class="flex gap-2">
              <el-avatar
                alt="avatar"
                class="box-border w-28px h-28px rounded-full"
                :size="28"
                :src="userInfo?.avatar || ''"
              >
                <e-icon icon="user" />
              </el-avatar>
              <span>{{ userInfo?.nickname || userInfo?.username }}</span>
            </div>
            <e-icon icon="setting" />
          </template>
          <app-menu :items="sidebarRoutes" />
        </sidebar>
      </el-drawer>
    </el-main>
  </el-container>
</template>

<style lang="scss" scoped>
.el-container {
  width: 100vw;
  height: 100vh;

  .el-header {
    height: auto;

    .navbar-container {
      position: relative;
      z-index: 1;
      box-sizing: border-box;
      display: flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 50px;
      overflow: hidden;
      color: var(--navbar-text-color);
      background: var(--navbar-bg);
      border-bottom: 1px solid var(--el-border-color-light);
      transition: height 0.28s;

      .left-side {
        display: flex;
        align-items: center;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      .right-side {
        display: flex;
        flex-shrink: 0;
        gap: 16px;
        align-items: center;
        height: 100%;
        padding-right: 12px;
        margin-left: 16px;
      }
    }
  }
}

.sidebar {
  :deep(.sidebar-header) {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :deep(.sidebar-footer) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
  }
}
</style>
