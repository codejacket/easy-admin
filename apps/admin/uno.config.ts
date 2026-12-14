import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [presetWind3()],
  shortcuts: {
    // 文本层级色
    'text-primary': 'color-[var(--el-text-color-primary)]',
    'text-regular': 'color-[var(--el-text-color-regular)]',
    'text-secondary': 'color-[var(--el-text-color-secondary)]',
    'text-placeholder': 'color-[var(--el-text-color-placeholder)]',
    'text-disabled': 'color-[var(--el-text-color-disabled)]',
    // 主题状态色
    'primary-text': 'text-[var(--el-color-primary)]',
    'success-text': 'text-[var(--el-color-success)]',
    'warning-text': 'text-[var(--el-color-warning)]',
    'danger-text': 'text-[var(--el-color-danger)]',
    'info-text': 'text-[var(--el-color-info)]',
  },
})
