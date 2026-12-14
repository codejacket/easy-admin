<script setup lang="ts">
import { colord } from 'colord'
import { ElTooltip } from 'element-plus'
import { computed } from 'vue'

import { useLocale, useNamespace } from '../../../composables'
import type { Color } from '../../../utils'
import { EColorPickerPanel } from '../../color-picker-panel'

defineOptions({
  name: 'EColorPicker',
  inheritAttrs: false,
})

const modelValue = defineModel<Color>()

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
})

const { t } = useLocale()
const ns = useNamespace('color-picker')

const color = computed(() => colord(modelValue.value || '#000'))
const hex = computed(() => color.value.toHex())
const hsl = computed(() => color.value.toHsl())
</script>

<template>
  <el-tooltip
    :disabled="disabled"
    effect="light"
    :fallback-placements="['bottom', 'top', 'right', 'left']"
    :gpu-acceleration="false"
    :hide-after="0"
    :offset="8"
    persistent
    popper-style="padding: 0; box-shadow: var(--el-box-shadow-light)"
    transition="el-zoom-in-top"
    trigger="click"
  >
    <slot :color="color">
      <div
        :aria-description="t('el.colorpicker.description', { color: hex })"
        :class="[ns.b(), ns.is('disabled', disabled)]"
        role="button"
      >
        <div :class="ns.e('trigger')">
          <span :class="ns.e('color')">
            <span :class="ns.e('color-inner')" :style="{ backgroundColor: hex }">
              <span :style="{ color: `hsl(${hsl.h}, 100%, ${hsl.l < 50 ? 95 : 5}%)` }">
                {{ hex.toUpperCase() }}
              </span>
            </span>
          </span>
        </div>
      </div>
    </slot>
    <template #content>
      <e-color-picker-panel v-bind="$attrs" v-model="modelValue" />
    </template>
  </el-tooltip>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(color-picker) {
  position: relative;
  display: inline-block;
  height: 24px;
  line-height: normal;
  outline: none;

  @include e(trigger) {
    position: relative;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: auto;
    min-width: 32px;
    height: 100%;
    padding: 2px;
    font-size: 0;
    cursor: pointer;
    border: 1px solid var(--el-border-color);
    border-radius: 4px;

    @include e(color) {
      position: relative;
      box-sizing: border-box;
      display: block;
      width: 100%;
      height: 100%;
      text-align: center;
      border: 1px solid var(--el-text-color-secondary);
      border-radius: var(--el-border-radius-small);

      @include e(color-inner) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;

        span {
          width: 64px;
          padding: 2px;
          font-size: 12px;
        }
      }
    }
  }

  &.is-disabled {
    @include e(trigger) {
      cursor: not-allowed;
      user-select: none;
      background-color: var(--el-fill-color-light);

      @include e(color) {
        opacity: 0.3;
      }
    }
  }
}
</style>
