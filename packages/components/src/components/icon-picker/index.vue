<script setup lang="ts">
import { useIconify, useVirtualList } from '@easy/composables'
import { EIcon } from '@easy/ui'
import { ElPopover, ElScrollbar, ElInput, ElSelect } from '@easy/ui/element-plus'
import { chunk } from 'lodash-es'
import { computed, watch, useTemplateRef } from 'vue'
import type { CSSProperties } from 'vue'

import type { IconPickerProps } from './index'

const modelValue = defineModel<string>()
const props = withDefaults(defineProps<IconPickerProps>(), {
  wrapOptions: () => ({
    width: 440,
    height: 268,
    gap: 8,
    cols: 10,
  }),
  prefixOptions: () => [
    {
      value: 'icons',
      label: 'Icons',
    },
    {
      value: 'ep',
      label: 'Element Plus',
    },
    {
      value: 'ant-design',
      label: 'Ant Design',
    },
    {
      value: 'icon-park-outline',
      label: 'Icon Park Outline',
    },
    {
      value: 'uil',
      label: 'UnoCSS',
    },
    {
      value: 'line-md',
      label: 'Material Line Icons',
    },
  ],
})

const popperStyle = computed((): CSSProperties => {
  return {
    width: `${props.wrapOptions.width + 40}px`,
    height: `${props.wrapOptions.height + 72}px`,
  }
})

const iconSize = computed(() => {
  // prettier-ignore
  return (props.wrapOptions.width + props.wrapOptions.gap) / props.wrapOptions.cols - props.wrapOptions.gap
})

const rowStyle = computed((): CSSProperties => {
  return {
    height: `${iconSize.value + props.wrapOptions.gap}px`,
    gap: `${props.wrapOptions.gap}px`,
  }
})

const { searchIcons, query, loading, resetQuery } = useIconify()
const icons = computed(() => chunk(searchIcons.value, props.wrapOptions.cols))

const scrollRef = useTemplateRef('scrollRef')
const [virtualList, wrapRef] = useVirtualList(icons, {
  wrapperTarget: () => scrollRef.value?.wrapRef?.querySelector?.('.el-scrollbar__view'),
  itemHeight: iconSize.value + props.wrapOptions.gap,
  overscan: 10,
})

watch(() => scrollRef.value?.wrapRef, wrapRef.ref)

function pickIcon(icon: string) {
  modelValue.value = icon
}

function onScroll() {
  wrapRef.onScroll({ preventDefault() {} })
}
</script>

<template>
  <el-popover
    :hide-after="0"
    popper-class="icon-picker-popover"
    :popper-style="popperStyle"
    trigger="click"
    @show="resetQuery"
  >
    <template #reference>
      <el-input v-bind="$attrs" :model-value="modelValue" placeholder="Please Select Icon" readonly>
        <template v-if="modelValue" #prefix>
          <e-icon color="var(--el-text-color-regular)" :icon="modelValue" />
        </template>
      </el-input>
    </template>
    <div class="w-full h-full box-border flex flex-col">
      <el-input v-model="query.search" clearable placeholder="请输入图标名称">
        <template #suffix>
          <e-icon icon="search" />
        </template>
        <template #append>
          <el-select
            v-model="query.prefix"
            :options="prefixOptions"
            placeholder="请选择图标集合"
            style="width: 120px"
            :teleported="false"
          />
        </template>
      </el-input>
      <el-scrollbar ref="scrollRef" v-loading="loading" @scroll="onScroll">
        <div
          v-for="item in virtualList"
          :key="item.index"
          class="flex overflow-hidden"
          :style="rowStyle"
        >
          <div
            v-for="icon in item.data"
            :class="['icon-item', { active: modelValue === icon }]"
            :style="{ width: `${iconSize}px`, height: `${iconSize}px` }"
            :title="icon"
            @click="pickIcon(icon)"
          >
            <e-icon :icon="icon" />
          </div>
        </div>
      </el-scrollbar>
    </div>
  </el-popover>
</template>

<style lang="scss">
.icon-picker-popover {
  padding: 10px !important;

  .el-input {
    padding: 10px;

    .el-input__wrapper {
      background: transparent;
    }

    .el-input-group__append {
      .el-select .el-select__wrapper {
        box-shadow: none;
      }
    }

    svg {
      color: var(--el-border-color-hover);
    }
  }

  .icon-item {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--el-text-color-secondary);
    cursor: pointer;
    border: 1px solid var(--el-border-color);
    border-radius: 2px;
    transition: var(--el-transition-box-shadow);

    svg {
      width: 75%;
      height: 75%;
    }

    &:hover {
      background: var(--el-color-primary-light-9);
      border-color: var(--el-color-primary);
      box-shadow: 0 0 3px var(--el-color-primary-light-5);

      svg {
        color: var(--el-color-primary);
      }
    }

    &.active {
      background: var(--el-color-primary-light-9);
      border-color: var(--el-color-primary);

      svg {
        color: var(--el-color-primary);
      }
    }
  }

  .el-scrollbar {
    padding: 0 10px;

    .el-scrollbar__bar.is-vertical {
      width: 4px;

      .el-scrollbar__thumb {
        opacity: 0.3;
      }
    }
  }
}
</style>
