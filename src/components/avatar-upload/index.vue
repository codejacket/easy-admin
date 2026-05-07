<script name="AvatarUpload" setup>
import { useCropper } from '@/hooks'
import { message } from '@plugins/modal'

const imgSrc = defineModel('imgSrc', { type: String, default: '' })

const { result, init, zoom, scale, rotate, replace, reset, destroy } = useCropper()
const imgRef = useTemplateRef('imgRef')

const img = ref('')
const open = ref(false)

function openDialog() {
  open.value = true
  img.value = unref(imgSrc)
}

function openedDialog() {
  init(imgRef)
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
function beforeUpload(file) {
  if (file.type.includes('image/')) {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      img.value = reader.result
      replace(reader.result)
    }
  } else {
    message.error($t('message.fileFormatError'))
  }
}
</script>

<template>
  <div class="avatar-upload" :title="$t('common.clickUploadAvatar')" @click="openDialog">
    <slot>
      <el-avatar class="avatar" :src="imgSrc" alt="avatar">
        <img src="@/assets/img/default-avatar.png" />
      </el-avatar>
    </slot>
    <e-dialog
      width="800px"
      v-model="open"
      :confirm="handleConfirm"
      :show-fullscreen="false"
      title="更换头像"
      append-to-body
      @opened="openedDialog"
      @close="closeDialog"
      @closed="closedDialog"
    >
      <div class="flex gap-30px items-center justify-center w-100% h-360px pt-6px mb-24px">
        <div class="max-w-60% h100% overflow-hidden">
          <img :src="img" ref="imgRef" crossorigin="anonymous" alt="" srcset="" />
        </div>
        <img class="rounded-full w200px h200px" :src="result" />
      </div>
      <div class="flex justify-center items-center gap12px">
        <el-upload
          :http-request="httpRequest"
          :show-file-list="false"
          :before-upload="beforeUpload"
        >
          <e-button i="upload" $t="common.upload" />
        </el-upload>
        <el-tooltip :content="$t('common.zoomIn')" :show-after="300" placement="top">
          <e-button i="zoom-in" @click="zoom(0.1)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.zoomOut')" :show-after="300" placement="top">
          <e-button i="zoom-out" @click="zoom(-0.1)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.flipY')" :show-after="300" placement="top">
          <e-button i="resize-horizontal" @click="scale('scaleX')" />
        </el-tooltip>
        <el-tooltip :content="$t('common.flipX')" :show-after="300" placement="top">
          <e-button i="resize-vertical" @click="scale('scaleY')" />
        </el-tooltip>
        <el-tooltip :content="$t('common.rotateLeft')" :show-after="300" placement="top">
          <e-button i="refresh-left" @click="rotate(-90)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.rotateRight')" :show-after="300" placement="top">
          <e-button i="refresh-right" @click="rotate(90)" />
        </el-tooltip>
        <el-tooltip :content="$t('common.reset')" :show-after="300" placement="top">
          <e-button i="refresh" @click="reset" />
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
