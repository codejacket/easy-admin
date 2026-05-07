<script name="SystemLogo" setup>
const props = defineProps({
  color: {
    type: String,
    default: 'var(--el-color-primary)',
  },
  collapse: {
    type: Boolean,
    default: false,
  },
  link: {
    type: String,
  },
})
</script>

<template>
  <div class="flex items-center justify-center overflow-hidden" :style="{ color }">
    <router-link v-if="link" :to="link">
      <e-icon :color="color" icon="logo" />
    </router-link>
    <e-icon v-else :color="color" icon="logo" />
    <h1 class="system-logo-title" :class="{ collapse }">
      <span class="pl-8px">{{ $t('system.title') }}</span>
    </h1>
  </div>
</template>

<style lang="scss" scoped>
a {
  outline: none;
}

svg {
  flex-shrink: 0;
  font-size: 28px;
  cursor: pointer;
  outline: none;
}

.system-logo-title {
  overflow: hidden;
  font-family: Avenir, 'Helvetica Neue', Arial, Helvetica, sans-serif;
  font-size: 14px;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.28s;

  // width: calc-size(fit-content, size)
  interpolate-size: allow-keywords;

  &.collapse {
    width: 0;
    opacity: 0;
    transform: scaleX(0);
  }
}
</style>
