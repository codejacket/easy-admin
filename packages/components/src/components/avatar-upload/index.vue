<script setup lang="ts">
import { useCropper } from '@easy/composables'
import { $t } from '@easy/locales'
import { EModal, EButton, EDialog } from '@easy/ui'
import { ElAvatar, ElUpload, ElTooltip } from '@easy/ui/element-plus'
import { useTemplateRef, ref, unref } from 'vue'

const imgSrc = defineModel<string>('imgSrc')

const { result, init, zoom, scale, rotate, replace, reset, destroy } = useCropper()
const imgRef = useTemplateRef('imgRef')

const img = ref('')
const open = ref(false)

function openDialog() {
  open.value = true
  img.value = unref(imgSrc) || ''
}

function openedDialog() {
  init(imgRef as any)
}

function closeDialog() {
  open.value = false
}

function closedDialog() {
  destroy()
}

function handleConfirm() {
  imgSrc.value = result.value
}

function httpRequest() {}

// 上传预处理
function beforeUpload(file: File) {
  if (file.type.includes('image/')) {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      img.value = reader.result as string
      replace(reader.result as string)
    }
  } else {
    EModal.message.error($t('message.file-format-error'))
  }
}
</script>

<template>
  <div class="avatar-upload" :title="$t('common.click-upload-avatar')" @click="openDialog">
    <slot>
      <el-avatar alt="avatar" class="avatar" :src="imgSrc">
        <img src="@/assets/img/default-avatar.png" />
      </el-avatar>
    </slot>
    <e-dialog
      v-model="open"
      append-to-body
      :show-fullscreen="false"
      title="更换头像"
      width="800px"
      @close="closeDialog"
      @closed="closedDialog"
      @confirm="handleConfirm"
      @opened="openedDialog"
    >
      <div class="flex gap-30px items-center justify-center w-100% h-360px pt-6px mb-24px">
        <div class="max-w-60% h100% overflow-hidden">
          <img ref="imgRef" alt="" crossorigin="anonymous" :src="img" srcset="" />
        </div>
        <img class="rounded-full w200px h200px" :src="result" />
      </div>
      <div class="flex justify-center items-center gap12px">
        <el-upload
          :before-upload="beforeUpload"
          :http-request="httpRequest as any"
          :show-file-list="false"
        >
          <e-button $t="e.common.upload" icon="upload" />
        </el-upload>
        <el-tooltip :content="$t('common.zoom-in')" placement="top" :show-after="300">
          <e-button icon="zoom-in" @click="zoom(0.1)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.zoom-out')" placement="top" :show-after="300">
          <e-button icon="zoom-out" @click="zoom(-0.1)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.flip-y')" placement="top" :show-after="300">
          <e-button icon="resize-horizontal" @click="scale('scaleX')" />
        </el-tooltip>
        <el-tooltip :content="$t('common.flip-x')" placement="top" :show-after="300">
          <e-button icon="resize-vertical" @click="scale('scaleY')" />
        </el-tooltip>
        <el-tooltip :content="$t('common.rotate-left')" placement="top" :show-after="300">
          <e-button icon="refresh-left" @click="rotate(-90)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.rotate-right')" placement="top" :show-after="300">
          <e-button icon="refresh-right" @click="rotate(90)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.reset')" placement="top" :show-after="300">
          <e-button icon="refresh" @click="reset" />
        </el-tooltip>
      </div>
    </e-dialog>
  </div>
</template>

<style lang="scss" scoped>
.avatar-upload {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 50%;

  .avatar {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    box-shadow: var(--el-box-shadow-lighter);
  }

  &:hover::after {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    font-size: 25px;
    font-style: normal;
    color: hsl(0deg 0% 93%);
    cursor: pointer;
    content: '+';
    background: rgb(0 0 0 / 30%);
    border-radius: 50%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
}
</style>
