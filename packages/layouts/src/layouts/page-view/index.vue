<script setup lang="ts">
import { defineComponent, markRaw, h, onMounted } from 'vue'
import type { RouteLocationNormalizedLoadedGeneric } from 'vue-router'

const props = defineProps<{
  includeNames?: string[]
  excludeNames?: string[]
  getName: (route: RouteLocationNormalizedLoadedGeneric) => string
  getTransitionName: (route: RouteLocationNormalizedLoadedGeneric) => string
  getVersion: (path: string) => string | number
}>()

const emit = defineEmits<{
  mounted: [path: string]
}>()

const PageShell = defineComponent({
  name: 'PageShell',
  props: ['vnode', 'path'],
  setup(ps) {
    onMounted(() => {
      emit('mounted', ps.path)
    })
    return () => h(ps.vnode)
  },
})

const wrapperCache = new Map<string, ReturnType<typeof defineComponent>>()

function getWrapper(route: RouteLocationNormalizedLoadedGeneric) {
  if (!wrapperCache.has(route.path)) {
    wrapperCache.set(
      route.path,
      markRaw(
        defineComponent({
          name: props.getName(route),
          props: ['vnode', 'path'],
          setup(ps) {
            return () =>
              h(PageShell, {
                vnode: ps.vnode,
                path: ps.path,
                key: `${props.getVersion(ps.path)}`,
              })
          },
        }),
      ),
    )
  }
  return wrapperCache.get(route.path)!
}
</script>

<template>
  <router-view v-slot="{ Component, route }">
    <transition mode="out-in" :name="getTransitionName(route)">
      <keep-alive :exclude="excludeNames" :include="includeNames">
        <component
          :is="getWrapper(route)"
          :key="route.path"
          :path="route.path"
          :vnode="Component"
        />
      </keep-alive>
    </transition>
  </router-view>
</template>
