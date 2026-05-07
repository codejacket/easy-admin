<script name="EButton" setup>
import { buttonGroupContextKey } from '@/components/e-button-group/constants'
import { $t } from '@/locales'
import { defaults } from 'lodash-es'

const props = defineProps({
  i: {
    type: String,
  },
  t: {
    type: String,
  },
  autoInsertSpace: {
    type: Boolean,
    default: false,
  },
})

const buttonGroupContext = inject(buttonGroupContextKey, {})
const attrs = useAttrs()

const finalProps = computed(() => defaults({}, props, buttonGroupContext))
const text = computed(() => {
  return attrs.$t ? $t(attrs.$t) : finalProps.value.t
})
const shouldAddSpace = computed(() => {
  if (finalProps.value.autoInsertSpace && text.value) {
    return /^\p{Unified_Ideograph}{2}$/u.test(text.value.trim())
  }
})
</script>

<template>
  <el-button v-bind="buttonGroupContext">
    <e-icon v-if="finalProps.i" :icon="finalProps.i" />
    <span :class="{ 'el-button__text--expand': shouldAddSpace }" v-if="text" v-text="text" />
    <slot v-else />
  </el-button>
</template>

<style lang="scss" scoped>
.el-button {
  svg:first-child:not(:last-child) {
    margin-right: 5px;
  }
}
</style>
