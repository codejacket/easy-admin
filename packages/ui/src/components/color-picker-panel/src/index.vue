<script setup lang="ts">
import type { Colord } from 'colord'
import { ElSelect, ElInput, ElOption } from 'element-plus'
import { clamp } from 'lodash-es'
import { ref, computed, useTemplateRef } from 'vue'

import { useLocale } from '../../../composables'
import { useNamespace } from '../../../composables'
import { EModal } from '../../../plugins'
import { formatColor, type Color } from '../../../utils'
import type { ColorPickerPanelProps, ColorFormat } from './index'
import { useColorPicker } from './use-color-picker'

defineOptions({
  name: 'EColorPickerPanel',
})

const props = withDefaults(defineProps<ColorPickerPanelProps>(), {
  showAlpha: true,
  showEyeDropper: true,
  showPreview: true,
  showPredefine: true,
  showHistory: true,
  format: 'hex',
  disabled: false,
})

const modelValue = defineModel<Color>({
  set(val) {
    return formatColor(val, props.format)
  },
})

const { t } = useLocale()
const ns = useNamespace('color-picker-panel')
const selectedColorIndex = ref(-1)
const historyColors = ref<Colord[]>([])
const predefineColors = ref<Colord[]>([])
const mode = ref<ColorFormat>('hex')
const panelRef = useTemplateRef<HTMLDivElement>('panelRef')
const { left, top, hue, alpha, inputs, color, changeLtha, changeInputs, openEyeDropper } =
  useColorPicker(
    modelValue,
    mode,
    panelRef,
    computed(() => props.disabled),
  )

const keyMoveMap = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
} as const

function handleKeyDownPanel(e: KeyboardEvent) {
  if (!panelRef.value) return
  const { width, height } = panelRef.value?.getBoundingClientRect()
  const offset = keyMoveMap[e.key as keyof typeof keyMoveMap]
  if (offset) {
    const l = clamp(left.value + offset[0], 0, width)
    const t = clamp(top.value + offset[1], 0, height)
    left.value = l
    top.value = t
    changeLtha(l, t, hue.value, alpha.value)
  }
}

function handleChangeHue(e: InputEvent) {
  const target = e.target as HTMLInputElement
  changeLtha(left.value, top.value, Number(target.value), alpha.value)
}

function handleChangeAlpha(e: InputEvent) {
  const target = e.target as HTMLInputElement
  changeLtha(left.value, top.value, hue.value, Number(target.value))
}

function handleBlurHistoryColor() {
  selectedColorIndex.value = -1
}

function addHistoryColor() {
  if (historyColors.value.length === 0 || historyColors.value[0]?.toHex() !== color.value.toHex()) {
    historyColors.value.unshift(color.value)
    historyColors.value.splice(30, 1)
  }
}

function removeHistoryColor() {
  if (selectedColorIndex.value > -1) {
    historyColors.value.splice(selectedColorIndex.value, 1)
  }
  selectedColorIndex.value = -1
}

async function copyColor() {
  await navigator.clipboard.writeText(color.value.toHex())
  EModal.message.success('复制成功')
}
</script>

<template>
  <div :class="ns.b()">
    <div
      ref="panelRef"
      :class="[ns.e('panel'), ns.is('disabled', disabled)]"
      :style="{ backgroundColor: `hsl(${hue},100%,50%)` }"
      tabindex="1"
      @keydown="handleKeyDownPanel"
    >
      <div
        :class="ns.e('panel-pointer')"
        :style="{ background: color.toHex?.(), left: `${left}px`, top: `${top}px` }"
      ></div>
    </div>
    <div :class="ns.e('controls')">
      <div :class="ns.e('sliders')">
        <input
          v-model="hue"
          :class="ns.e('hue-slider')"
          :disabled="disabled"
          max="360"
          min="0"
          type="range"
          @input="handleChangeHue"
        />
        <input
          v-if="showAlpha"
          v-model="alpha"
          :class="ns.e('alpha-slider')"
          :disabled="disabled"
          max="100"
          min="0"
          type="range"
          @input="handleChangeAlpha"
        />
      </div>
      <div class="flex flex-col justify-between items-center">
        <e-icon
          class="text-18px -mt-6px -ml-3px"
          :class="[ns.e('button')]"
          icon="dropper"
          @click="openEyeDropper"
        />
        <div
          :class="ns.e('preview-button')"
          :style="{ background: color.toHex() }"
          @click="copyColor"
        ></div>
      </div>
    </div>
    <div :class="ns.e('inputs')">
      <el-select
        v-model="mode"
        :disabled="disabled"
        fit-input-width
        popper-class="e-select__format"
        size="small"
        style="flex-shrink: 0; width: 60px"
        :teleported="false"
      >
        <el-option label="hex" value="hex" />
        <el-option label="rgb" value="rgb" />
        <el-option label="hsl" value="hsl" />
      </el-select>
      <template v-if="mode === 'hex'">
        <el-input v-model="inputs.hex" :disabled="disabled" size="small" @input="changeInputs" />
      </template>
      <template v-if="mode === 'rgb'">
        <el-input
          v-model.number="inputs.rgb.r"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
        <el-input
          v-model.number="inputs.rgb.g"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
        <el-input
          v-model.number="inputs.rgb.b"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
        <el-input
          v-model.number="inputs.rgb.a"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
      </template>
      <template v-if="mode === 'hsl'">
        <el-input
          v-model.number="inputs.hsl.h"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
        <el-input
          v-model.number="inputs.hsl.s"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
        <el-input
          v-model.number="inputs.hsl.l"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
        <el-input
          v-model.number="inputs.hsl.a"
          :disabled="disabled"
          size="small"
          @input="changeInputs"
        />
      </template>
    </div>
    <div v-if="showHistory" :class="ns.e('history')">
      <div :class="ns.e('title')">
        <span>{{ t('e.color-picker-panel.history') }}</span>
        <div :class="ns.e('buttons')">
          <e-icon :class="ns.e('button')" icon="plus" @click="addHistoryColor" />
          <e-icon
            :class="ns.e('button')"
            icon="delete"
            @click="removeHistoryColor"
            @mousedown.prevent
          />
        </div>
      </div>
      <div v-if="historyColors.length" :class="ns.e('color-items')">
        <div
          v-for="(c, index) in historyColors"
          :class="[ns.e('color-item'), ns.is('selected', selectedColorIndex === index)]"
          :style="{ background: c.toHex() }"
          tabindex="0"
          @blur="handleBlurHistoryColor()"
          @click="() => (modelValue = c as Colord)"
          @focus="selectedColorIndex = index"
        ></div>
      </div>
    </div>
    <div v-if="showPredefine" :class="ns.e('predefine')">
      <div :class="ns.e('title')">
        <span>{{ t('e.color-picker-panel.predefine') }}</span>
        <div :class="ns.e('buttons')"></div>
      </div>
      <div v-if="predefineColors.length" :class="ns.e('color-items')">
        <div
          v-for="c in predefineColors"
          :class="ns.e('color-item')"
          :style="{ background: c.toHex() }"
          tabindex="0"
          @click="() => (modelValue = c as Colord)"
        ></div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(color-picker-panel) {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 264px;
  padding: 12px;

  @include e('panel') {
    position: relative;
    height: 160px;
    outline: none;
    background: linear-gradient(0deg, #000, transparent), linear-gradient(90deg, #fff, transparent);
    border-radius: 4px;

    @include e('panel-pointer') {
      position: absolute;
      width: 8px;
      height: 8px;
      cursor: pointer;
      border-radius: 50%;
      box-shadow:
        0 0 0 1.5px #fff,
        inset 0 0 1px 1px rgb(0 0 0 / 30%),
        0 0 1px 2px rgb(0 0 0 / 40%);
      transform: translate(-50%, -50%);
    }

    &.is-disabled {
      pointer-events: none;
      cursor: not-allowed;
      opacity: 0.8;

      @include e('panel-pointer') {
        cursor: not-allowed !important;
      }
    }
  }

  @include e('controls') {
    display: flex;
    gap: 10px;
    justify-content: space-between;

    @include e('sliders') {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;

      input[type='range'] {
        position: relative;
        height: 12px;
        margin: 0;
        appearance: none;
        outline: none;
        border-radius: 2px;

        &::-webkit-slider-thumb {
          position: relative;
          width: 5px;
          height: 15px;
          appearance: none;
          cursor: pointer;
          background: lab(100% 0.01 -0.01);
          border: 1px solid var(--el-border-color-lighter);
          border-radius: 1px;
          box-shadow: 0 0 2px rgb(0 0 0 / 60%);
        }

        &[disabled] {
          cursor: not-allowed;

          &::-webkit-slider-thumb {
            cursor: not-allowed;
          }
        }
      }

      input[type='range'] & {
        @include e('hue-slider') {
          background: linear-gradient(
            to right,
            rgb(255 0 0) 0%,
            rgb(255 255 0) 17%,
            rgb(0 255 0) 33%,
            rgb(0 255 255) 50%,
            rgb(0 0 255) 67%,
            rgb(255 0 255) 83%,
            rgb(255 0 0) 100%
          );
        }
      }

      input[type='range'] & {
        @include e('alpha-slider') {
          background-image:
            linear-gradient(
              45deg,
              var(--el-color-picker-alpha-bg-a) 25%,
              var(--el-color-picker-alpha-bg-b) 25%
            ),
            linear-gradient(
              135deg,
              var(--el-color-picker-alpha-bg-a) 25%,
              var(--el-color-picker-alpha-bg-b) 25%
            ),
            linear-gradient(
              45deg,
              var(--el-color-picker-alpha-bg-b) 75%,
              var(--el-color-picker-alpha-bg-a) 75%
            ),
            linear-gradient(
              135deg,
              var(--el-color-picker-alpha-bg-b) 75%,
              var(--el-color-picker-alpha-bg-a) 75%
            );
          background-position:
            0 0,
            6px 0,
            6px -6px,
            0 6px;
          background-size: 12px 12px;

          --el-color-picker-alpha-bg-a: rgb(128 128 128 / 40%);
          --el-color-picker-alpha-bg-b: transparent;

          &::before {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            content: '';
            background: linear-gradient(to right, rgb(255 69 0 / 0%) 0%, gray 100%);
          }
        }
      }
    }

    @include e('preview-button') {
      width: 18px;
      height: 18px;
      margin-bottom: -2px;
      cursor: pointer;
      border-radius: 2px;
      box-shadow:
        inset 0 0.5px 0 hsl(218deg 20% 90%),
        inset 0.5px 0 0 hsl(218deg 20% 90%),
        inset 0 -0.5px 0 hsl(218deg 20% 90%),
        inset -0.5px 0 0 hsl(0deg 0% 86%);
    }
  }

  @include e('button') {
    box-sizing: content-box;
    flex-shrink: 0;
    padding: 3px;
    color: var(--el-text-color-regular);
    cursor: pointer;
    border-radius: 3px;

    &:hover {
      background: rgb(128 128 128 / 10%);
    }
  }

  @include e('inputs') {
    display: flex;
    gap: 6px;
  }

  @include e('history') {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  @include e('predefine') {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  @include e('title') {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: var(--el-text-color-primary);
  }

  @include e('buttons') {
    display: flex;
    gap: 4px;
    font-size: 14px;
  }

  @include e('color-items') {
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    gap: 8px;

    @include e('color-item') {
      width: 16px;
      aspect-ratio: 1 / 1;
      cursor: pointer;
      border-radius: 3px;
      box-shadow:
        inset 0 0.5px 0 hsl(218deg 20% 90%),
        inset 0.5px 0 0 hsl(218deg 20% 90%),
        inset 0 -0.5px 0 hsl(218deg 20% 90%),
        inset -0.5px 0 0 hsl(0deg 0% 86%);
      transition: transform 0.3s ease-in-out;

      &:hover {
        transform: scale(1.1);
      }

      &.is-selected {
        transform: scale(1.1);
      }
    }
  }
}
</style>

<style lang="scss">
.e-select__format {
  li {
    height: 26px;
    padding: 0 12px;
    line-height: 26px;
  }
}
</style>
