<script setup lang="ts">
import { useBreakpoints } from '@vueuse/core'
import { defaults, isPlainObject } from 'lodash-es'
import { inject, computed, useTemplateRef, getCurrentInstance } from 'vue'

import { useNamespace } from '../../../composables'
import { calcSpan, isNumeric, toNumeric } from '../../../utils'
import { rowContextKey, breakpointSizes } from '../../row'
import type { ColProps } from './index'

defineOptions({
  name: 'ECol',
})

const props = withDefaults(defineProps<ColProps>(), {
  span: 24,
  offset: 0,
  push: 0,
  pull: 0,
  order: 0,
  xs: () => ({}),
  sm: () => ({}),
  md: () => ({}),
  lg: () => ({}),
  xl: () => ({}),
  tag: 'div',
})

const { gutter } = inject(rowContextKey, { gutter: computed(() => [0]) })
const ns = useNamespace('col')
const breakpoints = useBreakpoints(breakpointSizes)
const currentBreakpoint = breakpoints.active()
const colRef = useTemplateRef<HTMLElement>('colRef')

const style = computed(() => {
  const styles: Record<string, string | number> = {}
  // gutter
  const [gutterX = 0, gutterY = 0] = gutter.value
  if (gutterX) {
    styles.paddingLeft = styles.paddingRight = `${gutterX / 2}px`
  }
  if (gutterY) {
    styles.paddingTop = styles.paddingBottom = `${gutterY / 2}px`
  }
  const { span, offset, push, pull, order } = getColProps(props, currentBreakpoint.value)
  // span
  if (span === 'auto') {
    styles.flex = `0 0 auto`
  } else if (span === 'none') {
    styles.display = `none`
  } else {
    if (isNumeric(span)) {
      const pc = calcSpan(toNumeric(span) || 0)
      styles.flex = `0 0 ${pc}`
      styles.maxWidth = `${pc}`
    }
  }
  // offset
  if (offset === 'auto') {
    styles.marginLeft = `auto`
  } else {
    if (isNumeric(offset)) {
      const pc = calcSpan(toNumeric(offset) || 0)
      styles.marginLeft = `${pc}`
    }
  }
  // push
  if (isNumeric(push)) {
    const pc = calcSpan(toNumeric(push) || 0)
    styles.position = 'relative'
    styles.left = `${pc}`
  }
  // pull
  if (isNumeric(pull)) {
    const pc = calcSpan(toNumeric(pull) || 0)
    styles.position = 'relative'
    styles.right = `${pc}`
  }
  // order
  if (isNumeric(order)) {
    styles.order = toNumeric(order) || 0
  }
  return styles
})

function getColProps(props: any, bpValue: string) {
  const bpProps = props[bpValue]
  if (isPlainObject(bpProps)) {
    return defaults({}, bpProps, props)
  } else if (isNumeric(bpProps)) {
    return defaults({ span: bpProps }, props)
  }
}

const instance = getCurrentInstance()!
instance.exposed = colRef
</script>

<template>
  <component :is="tag" ref="colRef" :class="ns.b()" :style="style">
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
  </component>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(col) {
  box-sizing: border-box;
}
</style>
