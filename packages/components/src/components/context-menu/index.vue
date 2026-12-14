<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{
    appendToBody?: boolean
    closeOnClick?: boolean
  }>(),
  {
    appendToBody: false,
    closeOnClick: true,
  },
)

const visible = ref(false)
const position = reactive({ x: 0, y: 0 })

onMounted(() => {
  if (props.closeOnClick) {
    document.body.addEventListener('click', closeMenu)
  }
})

onUnmounted(() => {
  document.body.removeEventListener('click', closeMenu)
})

function handleBeforeEnter(el: any) {
  el.style.height = '0'
}

function handleAfterEnter(el: any) {
  el.style.transition = 'none'
}

function handleEnter(el: any) {
  el.style.height = 'auto'
  let h = el.clientHeight
  el.style.height = '0'
  requestAnimationFrame(() => {
    el.style.height = h + 'px'
    el.style.transition = 'height 0.3s'
  })
}

function openMenu(x: number, y: number) {
  visible.value = false
  position.x = x
  position.y = y
  requestAnimationFrame(() => {
    visible.value = true
  })
}

function closeMenu() {
  visible.value = false
}

defineExpose({ openMenu, closeMenu })
</script>

<template>
  <teleport :disabled="!appendToBody" to="body">
    <transition
      @after-enter="handleAfterEnter"
      @before-enter="handleBeforeEnter"
      @enter="handleEnter"
    >
      <ul
        v-if="visible"
        class="context-menu"
        :style="{ left: position.x + 'px', top: position.y + 'px' }"
      >
        <slot />
      </ul>
    </transition>
  </teleport>
</template>

<style lang="scss" scoped>
.context-menu {
  position: absolute;
  z-index: 3000;
  box-sizing: border-box;
  padding: 5px;
  overflow: hidden;
  font-size: 13px;
  font-weight: 400;
  cursor: pointer;
  list-style-type: none;
  background: var(--el-bg-color-overlay);
  border: 1px solid var(--el-border-color-light);
  border-radius: 4px;
  box-shadow: var(--el-box-shadow-light);
}
</style>
