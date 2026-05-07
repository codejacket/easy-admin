<script name="Horizontal" setup>
import SystemLogo from '@/components/system-logo'
import AppMain from '@/layout/components/app-main'
import Menu from '@/layout/components/menu'
import Navbar from '@/layout/components/navbar'
import Tabs from '@/layout/components/tabs'
import { useAppStoreRefs } from '@store/app'
import { useRouteStoreRefs } from '@store/route'
import { useSettingsStoreRefs } from '@store/settings'

const { tabFullscreen } = useAppStoreRefs()
const { sidebarRoutes } = useRouteStoreRefs()
const { header, tabs } = useSettingsStoreRefs()
</script>

<template>
  <e-render-slot>
    <template #slot>
      <Navbar :height="tabFullscreen ? 0 : header.height">
        <SystemLogo class="logo-container" />
        <Menu :data="sidebarRoutes" mode="horizontal">
          <template #default="{ meta }">
            <e-icon class="mr-6px" :icon="meta.icon" />
            <span class="text-ellipsis">{{ meta.title }}</span>
          </template>
        </Menu>
      </Navbar>
      <Tabs v-if="tabs.show" />
    </template>
    <template #default="{ slot }">
      <el-container>
        <el-header v-if="header.fixed">
          <component :is="slot" />
        </el-header>
        <el-main>
          <el-scrollbar>
            <el-header v-if="!header.fixed">
              <component :is="slot" />
            </el-header>
            <AppMain />
          </el-scrollbar>
        </el-main>
      </el-container>
    </template>
  </e-render-slot>
</template>

<style lang="scss" scoped>
.el-container {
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

      .el-menu-item,
      .el-sub-menu {
        &:hover svg {
          color: var(--el-color-primary);
        }
      }

      .is-active {
        &.el-sub-menu > .el-sub-menu__title {
          color: var(--el-color-primary);
        }

        &.el-menu-item {
          svg {
            color: var(--el-color-primary);
          }
        }
      }
    }

    .menu-icon {
      color: var(--sidebar-text-color);
    }
  }
}
</style>
