<script setup lang="ts">
const show = ref(false)
</script>

<template>
  <div>
    <e-icon icon="search" @click="show = true" />
    <teleport to="body">
      <div v-if="show" class="search-page"></div>
    </teleport>
  </div>
</template>