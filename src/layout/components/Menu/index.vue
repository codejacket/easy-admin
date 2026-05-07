<script name="Menu" setup>
import { useAppStoreRefs } from '@store/app'
import { useSettingsStoreRefs } from '@store/settings'
import MenuItem from './menu-item'

const props = defineProps({
  data: {
    type: Array,
    default: [],
  },
})

const { collapse } = useAppStoreRefs()
const { sidebar } = useSettingsStoreRefs()
</script>

<template>
  <el-menu
    :default-active="$route.path"
    :collapse="collapse"
    :unique-opened="sidebar.uniqueOpened"
    :collapse-transition="false"
  >
    <template
      v-for="route in data.filter(route => route.meta && !route.meta.hidden)"
      :key="route.path"
    >
      <MenuItem :item="route">
        <template #default="{ meta }">
          <slot :meta="meta">
            <div>
              <e-icon class="mr-6px" :icon="meta.icon" />
            </div>
            <span>{{ meta.title }}</span>
          </slot>
        </template>
      </MenuItem>
    </template>
  </el-menu>
</template>
