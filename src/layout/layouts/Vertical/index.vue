<script name="Vertical" setup>
import SystemLogo from '@/components/system-logo'
import AppMain from '@/layout/components/app-main'
import Breadcrumb from '@/layout/components/breadcrumb'
import Hamburger from '@/layout/components/hamburger'
import Menu from '@/layout/components/menu'
import Navbar from '@/layout/components/navbar'
import Sidebar from '@/layout/components/sidebar'
import Tabs from '@/layout/components/tabs'
import { useAppStoreRefs } from '@store/app'
import { useRouteStoreRefs } from '@store/route'
import { useSettingsStoreRefs } from '@store/settings'

const { tabFullscreen, collapse } = useAppStoreRefs()
const { sidebarRoutes } = useRouteStoreRefs()
const { header, sidebar, tabs } = useSettingsStoreRefs()

const sidebarWidth = computed(() => {
  if (tabFullscreen.value) {
    return 0
  } else if (collapse.value) {
    return 54
  } else {
    return sidebar.value.width
  }
})
</script>

<template>
  <el-container>
    <el-aside>
      <Sidebar :width="sidebarWidth">
        <template #header>
          <SystemLogo class="w-full h-50px" :collapse="collapse" />
        </template>
        <Menu :data="sidebarRoutes">
          <template #default="{ meta }">
            <div>
              <e-icon class="mr-6px" :icon="meta.icon" />
            </div>
            <span>{{ meta.title }}</span>
          </template>
        </Menu>
        <template #footer>
          <div class="sidebar-footer">
            <Hamburger color="var(--sidebar-text-color)" />
          </div>
        </template>
      </Sidebar>
    </el-aside>
    <el-main class="flex flex-col">
      <e-render-slot>
        <template #slot>
          <Navbar :height="tabFullscreen ? 0 : header.height">
            <Hamburger class="mx-15px" />
            <Breadcrumb v-if="header.showBreadcrumb" />
          </Navbar>
          <Tabs v-if="tabs.show" />
        </template>
        <template #default="{ slot }">
          <component v-if="header.fixed" :is="slot" />
          <el-scrollbar>
            <component v-if="!header.fixed" :is="slot" />
            <AppMain />
          </el-scrollbar>
        </template>
      </e-render-slot>
    </el-main>
  </el-container>
</template>

<style lang="scss" scoped>
.el-container {
  width: 100vw;
  height: 100vh;

  .el-aside {
    z-index: 9;
    width: auto;
    box-shadow: 1px 0 6px rgb(0 0 0 / 10%);

    .sidebar-footer {
      display: flex;
      align-items: center;
      height: 50px;
      padding: 0 16px;
      border-top: 1px solid rgb(128 128 128 / 50%);
    }
  }
}
</style>
