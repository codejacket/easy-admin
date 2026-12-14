<script lang="ts" setup>
import { EIcon } from '@easy/ui'
import { ElBreadcrumb, ElBreadcrumbItem } from '@easy/ui/element-plus'
import type { Component } from 'vue'
import { computed, h } from 'vue'
import { useRoute } from 'vue-router'

const props = withDefaults(
  defineProps<{
    separatorIcon?: string | Component
    showIcon?: boolean
  }>(),
  {
    showIcon: true,
  },
)

const route = useRoute()

const icon = computed(() => {
  if (typeof props.separatorIcon === 'string') {
    return h(EIcon, { icon: props.separatorIcon })
  } else {
    return props.separatorIcon
  }
})
</script>

<template>
  <el-breadcrumb class="inline-block text-14px" separator="/" :separator-icon="icon">
    <transition-group name="breadcrumb">
      <el-breadcrumb-item
        v-for="({ icon, title }, index) in route.matched.slice(1).map((route) => route.meta as any)"
        :key="index"
      >
        <e-icon
          v-if="showIcon && icon"
          class="mr-4px"
          color="var(--el-text-color-regular)"
          :icon="icon"
        />
        <span>{{ title }}</span>
      </el-breadcrumb-item>
    </transition-group>
  </el-breadcrumb>
</template>

<style lang="scss" scoped>
.breadcrumb {
  &-enter-active {
    transition: all 0.2s;
  }

  &-enter-from,
  &-leave-active {
    opacity: 0;
    transform: translateX(-10px);
  }
}
</style>
