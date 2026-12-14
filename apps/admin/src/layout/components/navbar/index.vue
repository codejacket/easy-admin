<script setup lang="ts">
import { ModeSwitch, LangSelect, TimezoneSelect, Fullscreen, AvatarDropdown, GlobalSearch, Notification } from '@easy/layouts'
import { useAppStore } from '@store/app'
import { useRouteStore } from '@store/route'
import { useSettingsStore } from '@store/settings'
import { useUserStore } from '@store/user'
import { camelCase } from 'lodash-es'

import { $tm } from '@/locales'

const props = withDefaults(
  defineProps<{
    height?: number
  }>(),
  {
    height: 50,
  },
)

const router = useRouter()
const appStore = useAppStore()
const { settings, light } = storeToRefs(useSettingsStore())
const userStore = useUserStore()
const { userInfo } = storeToRefs(useUserStore())
const routeStore = useRouteStore()

const dropdownOptions = ref([
  {
    label: '个人中心',
    icon: 'user-center',
    onClick: () => router.push('/profile'),
  },
  {
    label: '系统配置',
    icon: 'setting',
    onClick: () => (appStore.showSettings = true),
  },
  {
    label: '退出登录',
    icon: 'power',
    divided: true,
    onClick: handleLogout,
  },
])

const langOptions = $tm('settings.system.children.language.options') as Record<string, string>
const timezoneOptions = $tm('settings.system.children.timezone.options') as Record<string, string>

function getComp(compMap: Record<string, any>, compName: string) {
  return compMap[camelCase(compName)]
}

async function handleLogout() {
  await EModal.confirm.warning('确定退出登录吗？')
  await userStore.logout()
  await router.push('/login')
}

function handleSearch(keyword: string) {
  return routeStore.searchRoutes(keyword).map(({ item }) => {
    return {
      label: item.title,
      path: item.path,
      icon: item.meta.icon,
      query: item.query,
    }
  })
}

function handleClickDataScreen() {
  window.open('localhost:8088')
}
</script>

<template>
  <div class="navbar-container" :style="{ height: `${height}px` }">
    <div class="left-side">
      <slot />
    </div>
    <div class="right-side">
      <e-scope>
        <template #['global-search']>
          <global-search class="nav-tool" @search="handleSearch" />
        </template>
        <template #['fullscreen']>
          <fullscreen class="nav-tool hover-expand" />
        </template>
        <template #['data-screen']>
          <e-icon class="nav-tool hover-shrink" icon="screen" @click="handleClickDataScreen" />
        </template>
        <template #['notification']>
          <notification class="nav-tool" />
        </template>
        <template #['lock-screen']>
          <e-icon class="nav-tool hover-shake" icon="lock" />
        </template>
        <template #['lang-select']>
          <lang-select v-model="settings.system.language" class="nav-tool hover-move-up" :options="langOptions" />
        </template>
        <template #['timezone-select']>
          <timezone-select v-model="settings.system.timezone" class="nav-tool hover-expand" :options="timezoneOptions" />
        </template>
        <template #['mode-switch']>
          <mode-switch v-model="light" class="nav-tool hover-shake" />
        </template>
        <template #default="comps">
          <template v-for="(item, index) in settings.navToolbar" :key="index">
            <component :is="getComp(comps, item.is)" v-if="getComp(comps, item.is) && item.show" />
          </template>
        </template>
      </e-scope>
      <el-divider direction="vertical" />
      <avatar-dropdown
        :avatar="userInfo?.avatar || ''"
        :label="userInfo?.nickname"
        :options="dropdownOptions"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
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

    .nav-tool {
      font-size: 16px;
      cursor: pointer;
    }

    .hover-shake:hover {
      animation: shake 0.5s ease-in-out;
    }

    .hover-expand:hover {
      animation: expand 0.5s forwards;
    }

    .hover-shrink:hover {
      animation: shrink 0.5s forwards;
    }

    .hover-move-up:hover {
      animation: move-up 0.5s;
    }

    .el-divider {
      height: 18px;
      margin-right: -6px;
      margin-left: -2px;
      border-color: var(--navbar-text-color);
      border-left-width: 1px;
      opacity: 0.3;
    }

    @keyframes shake {
      0%,
      100% {
        transform: rotate(0);
      }

      25% {
        transform: rotate(-10deg);
      }

      75% {
        transform: rotate(10deg);
      }
    }

    @keyframes expand {
      0% {
        transform: scale(1);
      }

      50% {
        transform: scale(1.1);
      }

      100% {
        transform: scale(1);
      }
    }

    @keyframes shrink {
      0% {
        transform: scale(1);
      }

      50% {
        transform: scale(0.9);
      }

      100% {
        transform: scale(1);
      }
    }

    @keyframes move-up {
      0% {
        transform: translateY(0);
      }

      50% {
        transform: translateY(-2px);
      }

      100% {
        transform: translateY(0);
      }
    }
  }
}
</style>
