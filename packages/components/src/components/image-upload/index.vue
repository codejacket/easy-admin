<script setup lang="ts">
import { $t } from '@easy/locales'
import { EModal, EIcon } from '@easy/ui'
import { ElUpload, type UploadRawFile } from '@easy/ui/element-plus'
import { addUnit } from '@easy/utils'
import { computed, type CSSProperties } from 'vue'

import type { ImageUploadProps } from './index'

const modelValue = defineModel<string | null>({ default: '' })
const props = withDefaults(defineProps<ImageUploadProps>(), {
  width: 120,
  height: 120,
  fit: 'cover',
  shape: 'circle',
})

const style = computed((): CSSProperties => {
  return {
    width: addUnit(props.width),
    height: addUnit(props.height),
    borderRadius: props.shape === 'circle' ? '50%' : '6px',
  }
})

function beforeUpload(file: UploadRawFile) {
  if (file.type.includes('image/')) {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      modelValue.value = reader.result as string
    }
  } else {
    EModal.message.error($t('message.fileFormatError'))
  }
}

function previewImage() {
  if (modelValue.value) {
    EModal.imageViewer.open(modelValue.value)
  }
}

function removeImage() {
  modelValue.value = ''
}
</script>

<template>
  <el-upload
    :before-upload="beforeUpload"
    class="image-upload"
    :show-file-list="false"
    :style="style"
  >
    <div v-if="modelValue" class="image-container">
      <img :src="modelValue" :style="{ objectFit: fit }" />
      <div class="image-upload-actions" @click.stop>
        <e-icon icon="zoom-in" @click="previewImage" />
        <e-icon icon="delete" @click="removeImage" />
      </div>
    </div>
    <e-icon v-else class="image-upload-icon" icon="plus" />
  </el-upload>
</template>

<style lang="scss" scoped>
.image-upload :deep(.el-upload) {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 40px;
  overflow: hidden;
  cursor: pointer;
  background: rgb(128 128 128 / 4%);
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  transition: var(--el-transition-duration-fast);

  &:hover {
    border-color: var(--el-color-primary);
  }

  .image-container {
    position: relative;
    width: 100%;
    height: 100%;

    img {
      width: 100%;
      height: 100%;
      vertical-align: middle;
      object-fit: cover;
    }

    .image-upload-actions {
      position: absolute;
      inset: 0;
      display: flex;
      gap: 6px;
      align-items: center;
      justify-content: center;
      color: #fff;
      cursor: default;
      background-color: var(--el-overlay-color-lighter);
      opacity: 0;
      transition: opacity var(--el-transition-duration);

      &:hover {
        opacity: 1;
      }

      .e-icon {
        font-size: 20px;
        cursor: pointer;
      }
    }
  }

  .image-upload-icon {
    font-size: 24px;
    color: #8c939d;
  }
}
</style>
