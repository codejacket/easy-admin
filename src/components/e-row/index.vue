<script name="ERow" setup>
import { toNumeric } from '@/utils/style'
import { rowContextKey } from './constants'

const props = defineProps({
  inline: {
    type: Boolean,
    default: false,
  },
  gutter: {
    type: [Number, String, Array],
  },
  justify: {
    type: String,
    default: 'start',
  },
  align: {
    type: String,
    default: 'stretch',
  },
  wrap: {
    type: Boolean,
    default: true,
  },
  tag: {
    type: String,
    default: 'div',
  },
})

const alignMap = {
  top: 'flex-start',
  middle: 'center',
  bottom: 'flex-end',
  stretch: 'stretch',
}

const rowRef = useTemplateRef('rowRef')
const gutter = computed(() => props.gutter)
const style = computed(() => {
  const styles = {
    display: props.inline ? 'inline-flex' : 'flex',
  }
  if (gutter.value) {
    const [gutterX = 0, gutterY = 0] = [].concat(gutter.value).map(toNumeric)
    if (gutterX) {
      styles.marginRight = styles.marginLeft = `-${gutterX / 2}px`
    }
    if (gutterY) {
      styles.marginBottom = styles.marginTop = `-${gutterY / 2}px`
    }
  }
  if (props.justify) {
    styles.justifyContent = props.justify
  }
  if (props.align) {
    styles.alignItems = alignMap[props.align] || 'stretch'
  }
  if (props.wrap) {
    styles.flexWrap = 'wrap'
  }
  return styles
})

provide(rowContextKey, {
  gutter,
})

const instance = getCurrentInstance()
instance.exposed = rowRef
</script>

<template>
  <component class="e-row" :style="style" :is="tag" ref="rowRef">
    <slot />
  </component>
</template>

<style lang="scss" scoped>
.e-row {
  box-sizing: border-box;
  display: flex;
  position: relative;
}
</style>
