<script setup lang="ts">
import { ElCard } from 'element-plus'

import { useNamespace } from '../../../composables'
import { EIcon } from '../../icon'
import type { CardProps, CardSlots } from './index'

defineOptions({
  name: 'ECard',
})

const props = withDefaults(defineProps<CardProps>(), {})
const slots = defineSlots<CardSlots>()

const ns = useNamespace('card')
</script>

<template>
  <el-card :class="ns.b()">
    <template
      v-if="$slots.header || $attrs.header || $slots.title || title || $slots.extra"
      #header="slotProps"
    >
      <slot v-bind="{ ...slotProps }" name="header">
        <div v-if="$slots.title || title || $slots.extra" :class="ns.e('default-header')">
          <div :class="ns.e('title')">
            <slot name="title">
              <e-icon v-if="titleIcon" :class="ns.e('title-icon')" :icon="titleIcon" />
              <span>{{ title }}</span>
            </slot>
          </div>
          <div v-if="$slots.extra">
            <slot name="extra" />
          </div>
        </div>
        <template v-else>{{ $attrs.header }}</template>
      </slot>
    </template>
    <template #default="slotProps">
      <slot v-bind="{ ...slotProps }" />
    </template>
    <template v-if="$slots.footer" #footer="slotProps">
      <slot v-bind="{ ...slotProps }" name="footer" />
    </template>
  </el-card>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(card) {
  @include e(default-header) {
    display: flex;
    align-items: center;
    justify-content: space-between;

    @include e(title) {
      display: flex;
      align-items: center;

      @include e(title-icon) {
        margin-right: 4px;
      }
    }
  }
}
</style>
