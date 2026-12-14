<script setup lang="ts">
import { EIcon } from '@easy/ui'
import { computed, type CSSProperties } from 'vue'

import { TYPES, SIZE_MAP, SHAPE_MAP, VECTOR_MAP, ARRANGEMENT_SPREAD_MAP } from './constants'
import type { FloatButtonProps } from './index'

const expand = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<FloatButtonProps>(), {
  type: 'primary',
  trigger: 'click',
  icon: 'plus',
  size: 'default',
  subSize: 'small',
  minGap: 8,
  shape: 'circle',
  direction: 'right',
  arrangement: 'linear',
  subButtons: () => [],
})

const size = computed(() => SIZE_MAP[props.size as keyof typeof SIZE_MAP] || (props.size as number))
const subSize = computed(
  () => SIZE_MAP[props.subSize as keyof typeof SIZE_MAP] || (props.subSize as number),
)

const trigger = computed(() => {
  if (props.trigger === 'click') {
    return {
      onClick: () => {
        expand.value = !expand.value
      },
    }
  } else {
    return {
      onMouseenter: () => {
        expand.value = true
      },
      onMouseleave: () => {
        expand.value = false
      },
    }
  }
})

const buttonStyle = computed((): CSSProperties => {
  const style: CSSProperties = {}
  if (TYPES.includes(props.type)) {
    if (props.plain) {
      style.backgroundColor = `var(--el-color-${props.type}-light-9)`
      style.color = `var(--el-color-${props.type})`
      style.border = `1px solid var(--el-color-${props.type}-light-8)`
    } else {
      style.backgroundColor = `var(--el-color-${props.type})`
      style.color = `white`
    }
  }
  style.borderRadius = SHAPE_MAP[props.shape as keyof typeof SHAPE_MAP] || '50%'
  style.width = `${size.value}px`
  style.height = `${size.value}px`
  return style
})

/** 根据 direction 获取方向向量 */
const directionVector = computed(() => {
  const dir = props.direction
  const v = VECTOR_MAP[dir] || VECTOR_MAP.right!
  const len = Math.sqrt(v.x * v.x + v.y * v.y)
  return { x: v.x / len, y: v.y / len }
})

/** 计算子按钮的位置 */
const subButtonPositions = computed(() => {
  const count = props.subButtons.length
  if (count === 0) return []

  const subBtnSize = subSize.value
  const minGap = props.minGap
  const minRadius = (size.value + subBtnSize) * 0.5 + minGap
  const vec = directionVector.value

  const positions: { x: number; y: number }[] = []

  if (props.arrangement === 'linear') {
    const step = subBtnSize + minGap
    const radius = minRadius
    // 线性排列：子按钮沿 direction 方向一字排开
    for (let i = 0; i < count; i++) {
      const distance = radius + i * step
      positions.push({
        x: vec.x * distance,
        y: vec.y * distance,
      })
    }
  } else {
    const spread = ARRANGEMENT_SPREAD_MAP[props.arrangement]
    const step = count > 1 ? spread / (count - (props.arrangement === 'circle' ? 0 : 1)) : 0
    const radius = Math.max(((subBtnSize + minGap) * 0.5) / Math.sin(step / 2), minRadius)
    const startAngle = Math.atan2(vec.y, vec.x) - spread / 2
    for (let i = 0; i < count; i++) {
      const angle = startAngle + step * i
      positions.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      })
    }
  }
  return positions
})

/** 计算子按钮样式（展开/收起动画） */
const getSubButtonStyle = (index: number): CSSProperties => {
  const pos = subButtonPositions.value[index]
  const subBtnSize = subSize.value

  if (!pos) return {}

  if (expand.value) {
    return {
      width: `${subBtnSize}px`,
      height: `${subBtnSize}px`,
      transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) scale(1)`,
      opacity: 1,
      transitionDelay: `${index * 30}ms`,
    }
  } else {
    return {
      width: `${subBtnSize}px`,
      height: `${subBtnSize}px`,
      transform: `translate(-50%, -50%) scale(0)`,
      opacity: 0,
      transitionDelay: `${(subButtonPositions.value.length - index) * 20}ms`,
    }
  }
}
</script>

<template>
  <div class="float-button-wrap" :class="`arrangement-${arrangement}`">
    <button v-bind="trigger" :aria-expanded="expand" class="float-button" :style="buttonStyle">
      <slot :expand="expand">
        <e-icon class="float-button-icon" :class="{ 'is-expanded': expand }" :icon="icon" />
      </slot>
    </button>
    <ul class="sub-button-list">
      <li
        v-for="(btn, index) in subButtons"
        :key="index"
        class="sub-button"
        :style="getSubButtonStyle(index)"
        @click="btn.onClick?.()"
      >
        <slot :button="btn" name="sub-button" :position="subButtonPositions[index]">
          <e-icon :icon="btn.icon" />
        </slot>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.float-button-wrap {
  position: relative;
  display: inline-block;
  width: 0;
  height: 0;

  .float-button {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-size: 14px;
    cursor: pointer;
    user-select: none;
    border: none;
    box-shadow: var(--el-box-shadow-lighter);
    transform: translate(-50%, -50%);
    transition:
      box-shadow 0.2s,
      transform 0.2s;

    &:active {
      transform: translate(-50%, -50%) scale(0.95);
    }

    .float-button-icon {
      transition: transform 0.25s ease;
      will-change: transform;

      &.is-expanded {
        transform: rotate(45deg);
      }
    }
  }

  .sub-button-list {
    position: absolute;
    top: 0;
    left: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
    list-style: none;

    .sub-button {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 5;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: auto;
      cursor: pointer;
      background-color: var(--el-bg-color);
      border-radius: 50%;
      box-shadow: var(--el-box-shadow-lighter);
      transition:
        transform 0.25s cubic-bezier(0.68, -0.55, 0.265, 1.55),
        opacity 0.2s ease;

      &:hover {
        box-shadow: var(--el-box-shadow-light);
      }

      > * {
        font-size: 14px;
        color: #606266;
      }
    }
  }
}
</style>
