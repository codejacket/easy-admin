import { withInstall, type SFCWithInstall } from '../../utils'
import FormItem from './src/index.vue'

export * from './src'

export const EFormItem: SFCWithInstall<typeof FormItem> = withInstall(FormItem)
