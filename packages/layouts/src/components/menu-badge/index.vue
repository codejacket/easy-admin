<script setup lang="ts">
import { APP_COLOR_TYPE } from '@easy/constants'

interface MenuBadgeProps {
  type?: 'dot' | 'text'
  text?: string
  color?: (typeof APP_COLOR_TYPE)[number]
}

const props = withDefaults(defineProps<MenuBadgeProps>(), {
  type: 'dot',
  text: '',
  color: 'primary',
})

function getBadgeStyle(color: (typeof APP_COLOR_TYPE)[number]) {
  return {
    color: `var(--el-color-${color})}`,
  }
}
</script>

<template>
  <div class="ml-auto" :class="`menu-badge-${type}`" :style="getBadgeStyle(color)">{{ text }}</div>
</template>

<style lang="scss" scoped>
@keyframes ping {
  0% {
    opacity: 1;
    transform: scale(1);
  }

  75%,
  100% {
    opacity: 0;
    transform: scale(2);
  }
}

.menu-badge-dot {
  width: 6px;
  height: 6px;
  background: var(--el-color-primary);
  border-radius: 50%;

  &::before {
    display: block;
    width: 100%;
    height: 100%;
    content: '';
    background: inherit;
    border-radius: 50%;
    animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
}

.menu-badge-text {
  min-width: 20px;
  height: 17px;
  padding: 0 4px;
  font-size: 10px;
  line-height: 16px;
  color: white;
  text-align: center;
  background: var(--el-color-success);
  border-radius: 4px;
}
</style>
