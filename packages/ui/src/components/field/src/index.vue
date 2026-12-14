<script setup lang="ts">
import { useNamespace } from '../../../composables'
import type { FieldProps } from './index'

const props = defineProps<FieldProps>()

const ns = useNamespace('field')
</script>

<template>
  <fieldset :class="ns.b()">
    <legend :class="legendClass">
      <slot name="legend">
        {{ legend }}
      </slot>
    </legend>
    <div :class="[ns.e('content'), contentClass]">
      <slot />
    </div>
  </fieldset>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(field) {
  border: 1px solid var(--el-border-color-light);

  legend {
    padding: 0 10px;
    margin-left: 20px;
  }

  @include e(content) {
    padding: 10px;
  }
}
</style>
