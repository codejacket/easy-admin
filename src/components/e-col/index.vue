<script name="ECol" setup>
import { breakpointSizes, rowContextKey } from '@/components/e-row/constants'
import { calcSpan, isNumeric, toNumeric } from '@/utils/style'
import { useBreakpoints } from '@vueuse/core'
import { isEmpty } from 'lodash-es'

const props = defineProps({
  span: {
    type: [Number, String],
    default: 24,
  },
  offset: {
    type: [Number, String],
    default: 0,
  },
  push: {
    type: [Number, String],
    default: 0,
  },
  pull: {
    type: [Number, String],
    default: 0,
  },
  order: {
    type: [Number, String],
    default: 0,
  },
  xs: {
    type: [Number, Object],
    default: () => ({}),
  },
  sm: {
    type: [Number, Object],
    default: () => ({}),
  },
  md: {
    type: [Number, Object],
    default: () => ({}),
  },
  lg: {
    type: [Number, Object],
    default: () => ({}),
  },
  xl: {
    type: [Number, Object],
    default: () => ({}),
  },
  tag: {
    type: String,
    default: 'div',
  },
})

const { gutter } = inject(rowContextKey, { gutter: computed(() => 0) })
const breakpoints = useBreakpoints(breakpointSizes)
const currentBreakpoint = breakpoints.active()
const colRef = useTemplateRef('colRef')
const style = computed(() => {
  const styles = {}
  // gutter
  if (gutter.value) {
    const [gutterX = 0, gutterY = 0] = [].concat(gutter.value).map(toNumeric)
    if (gutterX) {
      styles.paddingLeft = styles.paddingRight = `${gutterX / 2}px`
    }
    if (gutterY) {
      styles.paddingTop = styles.paddingBottom = `${gutterY / 2}px`
    }
  }
  const bpValue = props[currentBreakpoint.value]
  const { span, offset, push, pull, order } = isEmpty(bpValue) ? props : bpValue
  // span
  if (span === 'auto') {
    styles.flex = `0 0 auto`
  } else if (span === 'none') {
    styles.display = `none`
  } else {
    if (isNumeric(span)) {
      const pc = calcSpan(toNumeric(span))
      styles.flex = `0 0 ${pc}`
      styles.maxWidth = `${pc}`
    }
  }
  // offset
  if (offset === 'auto') {
    styles.marginLeft = `auto`
  } else {
    if (isNumeric(offset)) {
      const pc = calcSpan(toNumeric(offset))
      styles.marginLeft = `${pc}`
    }
  }
  // push
  if (isNumeric(push)) {
    const pc = calcSpan(toNumeric(push))
    styles.position = 'relative'
    styles.left = `${pc}`
  }
  // pull
  if (isNumeric(pull)) {
    const pc = calcSpan(toNumeric(pull))
    styles.position = 'relative'
    styles.right = `${pc}`
  }
  // order
  if (isNumeric(order)) {
    styles.order = toNumeric(order)
  }
  return styles
})

const instance = getCurrentInstance()
instance.exposed = colRef
</script>

<template>
  <component class="e-col" :style="style" :is="tag" ref="colRef">
    <slot />
  </component>
</template>

<style lang="scss" scoped>
.e-col {
  box-sizing: border-box;
}
</style>
