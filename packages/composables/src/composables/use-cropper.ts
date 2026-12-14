import Cropper from 'cropperjs'
import 'cropperjs/dist/cropper.min.css'
import { debounce } from 'lodash-es'
import { ref, unref, onUnmounted, type Ref } from 'vue'

export function useCropper(options: Cropper.Options = {}) {
  const cropperRef = ref()
  const result = ref('')
  const scaleX = ref(1)
  const scaleY = ref(1)

  const getPreviewImg = debounce(() => {
    result.value = unref(cropperRef)?.getCroppedCanvas()?.toDataURL() ?? ''
  }, 80)

  function init(imgEl: HTMLImageElement | Ref<HTMLImageElement>) {
    if (imgEl) {
      cropperRef.value = new Cropper(unref(imgEl), {
        aspectRatio: 1,
        viewMode: 1,
        dragMode: 'move',
        // cropBoxResizable: false,
        // cropBoxMovable: false,
        toggleDragModeOnDblclick: false,
        checkCrossOrigin: false,
        ...options,
        ready() { },
        cropmove() {
          getPreviewImg()
        },
        zoom() {
          getPreviewImg()
        },
        crop() {
          getPreviewImg()
        },
      })
    }
  }

  function zoom(num: number) {
    unref(cropperRef)?.zoom(num)
  }

  function scale(type: 'scaleX' | 'scaleY') {
    if (type === 'scaleX') {
      scaleX.value = scaleX.value === 1 ? -1 : 1
      unref(cropperRef)?.[type](unref(scaleX))
    } else {
      scaleY.value = scaleY.value === 1 ? -1 : 1
      unref(cropperRef)?.[type](unref(scaleY))
    }
  }

  function rotate(deg: number) {
    unref(cropperRef)?.rotate(deg)
  }

  function replace(url: string) {
    unref(cropperRef)?.replace(url)
  }

  function reset() {
    unref(cropperRef)?.reset()
  }

  function destroy() {
    unref(cropperRef)?.destroy()
    cropperRef.value = null
  }

  onUnmounted(() => destroy())

  return {
    cropperRef,
    result,
    init,
    zoom,
    scale,
    rotate,
    replace,
    reset,
    destroy,
  }
}
