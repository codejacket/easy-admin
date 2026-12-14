<script setup lang="ts">
import { ref, computed, useTemplateRef } from 'vue'

import { useNamespace } from '../../../composables'
import { formatTime, isNumber } from '../../../utils'
import { EIcon } from '../../icon'
import type { VideoProps } from './index'

const props = withDefaults(defineProps<VideoProps>(), {})

defineOptions({
  name: 'EVideo',
})

const ns = useNamespace('video')

const isPlayed = ref(false)
const paused = ref(true)
const videoRef = useTemplateRef<HTMLVideoElement | null>('videoRef')

const formatDuration = computed(() =>
  isNumber(props.duration) ? formatTime(props.duration) : props.duration,
)

const hasPoster = computed(() => !isPlayed.value && !!props.poster)
const hasDuration = computed(() => hasPoster.value && !!props.duration)

const handlePlay = () => (paused.value = false)
const handlePause = () => (paused.value = true)

function setIsPlayed(bool: boolean) {
  isPlayed.value = bool
}

const handleClick = (e: any) => {
  if (props.readonly) {
    props.onClick?.(e)
    return
  }

  setIsPlayed(true)
  const video = videoRef.value

  if (video) {
    if (video.ended || video.paused) {
      video.play()
    } else {
      video.pause()
    }
  }
  props.onClick?.(e)
}

defineExpose({
  video: videoRef,
})
</script>

<template>
  <div :class="ns.b()">
    <div v-if="hasPoster" :class="ns.e('poster')">
      <slot name="poster">
        <img :src="poster" v-bind="posterProps" />
      </slot>
    </div>
    <slot name="duration" v-bind="{ formatDuration }">
      <span v-if="hasDuration" :class="ns.e('duration')">
        {{ formatDuration }}
      </span>
    </slot>
    <div v-if="!readonly" :class="ns.e('player')">
      <video
        ref="videoRef"
        :class="ns.e('video')"
        controls
        :hidden="hasPoster"
        :src="src"
        @ended="handlePause"
        @pause="handlePause"
        @play="handlePlay"
      >
        <slot />
      </video>
    </div>
    <div v-if="hasPoster" :class="ns.e('action')" @click="handleClick">
      <slot name="play-icon" v-bind="{ handleClick }">
        <e-icon
          :class="ns.e('btn')"
          color="rgba(0,0,0,0.6)"
          icon="video"
          size="42"
          v-bind="iconProps"
        />
      </slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.e-video {
  position: relative;
  box-sizing: border-box;

  &__poster {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;

    img {
      display: block;
      max-width: 100%;
      max-height: 100%;
      margin: 0 auto;
      object-fit: contain;
    }
  }

  &__player {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;

    video {
      max-width: 100%;
      max-height: 100%;
      margin: 0 auto;
    }
  }

  &__duration {
    position: absolute;
    right: 10px;
    bottom: 4px;
    z-index: 1;
    color: #fff;
  }

  &__action {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    cursor: pointer;
    background: transparent;
  }

  &__btn {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
