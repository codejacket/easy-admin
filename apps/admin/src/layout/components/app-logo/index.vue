<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    collapse?: boolean
    link?: string
  }>(),
  {
    collapse: false,
    link: '/',
  },
)

const title = import.meta.env.VITE_APP_TITLE || 'HSOJ-Admin'
</script>

<template>
  <div class="app-logo">
    <e-scope>
      <template #['logo']>
        <e-icon icon="logo" />
      </template>
      <template #default="{ logo }">
        <router-link v-if="link" :to="link">
          <component :is="logo" />
        </router-link>
        <component :is="logo" v-else />
      </template>
    </e-scope>
    <h1 class="app-logo-title" :class="{ collapse }">
      <span class="pl-8px">{{ title }}</span>
    </h1>
  </div>
</template>

<style lang="scss" scoped>
.app-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: var(--el-color-primary);

  a {
    outline: none;
  }

  svg {
    flex-shrink: 0;
    font-size: 28px;
    cursor: pointer;
    outline: none;
  }

  .app-logo-title {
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
}
</style>
