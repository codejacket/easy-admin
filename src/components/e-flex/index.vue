<script name="EFlex" setup>
import { toPix } from '@/utils/style'

const props = defineProps({
  inline: {
    type: Boolean,
    default: false,
  },
  vertical: {
    type: Boolean,
    default: false,
  },
  gap: {
    type: [Number, String],
  },
  flex: {
    type: String,
    default: 'normal',
  },
  justify: {
    type: String,
    default: 'normal',
  },
  align: {
    type: String,
    default: 'normal',
  },
  wrap: {
    type: String,
    default: 'nowrap',
  },
  tag: {
    type: String,
    default: 'div',
  },
})

const flexRef = useTemplateRef('flexRef')

const style = computed(() => {
  const style = {
    display: props.inline ? 'inline-flex' : 'flex',
    justifyContent: props.justify,
    alignItems: props.align,
    flexWrap: props.wrap,
    flex: props.flex,
  }
  if (props.vertical) {
    style.flexDirection = 'column'
  }
  if (props.gap) {
    style.gap = toPix(props.gap)
  }
  return style
})

const instance = getCurrentInstance()
instance.exposed = flexRef
</script>

<template>
  <component :style="style" :is="tag" ref="flexRef">
    <slot />
  </component>
</template>
