<script name="DataScreen" setup>
function handleClick() {
  window.open('localhost:8088')
}
</script>

<template>
  <e-icon class="hover-shrink" icon="screen" @click="handleClick" />
</template>

<style lang="scss" scoped></style>
