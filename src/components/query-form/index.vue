<script name="QueryForm" setup>
import RefreshButton from '@/components/refresh-button'

const props = defineProps({
  show: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['search', 'reset'])

const formRef = useTemplateRef('formRef')

function search() {
  emit('search')
}

function reset() {
  formRef.value?.resetFields?.()
  emit('reset')
  emit('search')
}
</script>

<template>
  <el-collapse-transition>
    <div class="query-form" v-if="show">
      <e-form v-bind="$attrs" :gutter="[14, 14]" span="auto" ref="formRef">
        <slot />
        <e-form-item offset="auto">
          <e-button
            class="ml-auto"
            type="primary"
            i="search"
            plain
            @click="search"
            $t="common.search"
          />
          <RefreshButton plain @click="reset" $t="common.reset" />
        </e-form-item>
      </e-form>
    </div>
  </el-collapse-transition>
</template>

<style lang="scss" scoped>
.query-form {
  padding: 14px;
  border-bottom: 0.8px solid var(--el-border-color-lighter);

  :deep(.el-form-item) {
    min-width: 300px;
    margin: 0;
  }
}
</style>
