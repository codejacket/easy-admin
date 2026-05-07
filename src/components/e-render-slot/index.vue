<script name="ERenderSlot" setup>
const props = defineProps({
  content: {
    type: null,
  },
})

const slots = useSlots()
const slot = slots?.slot
</script>

<template>
  <slot :slot="slot" :content="content" />
</template>
