import { withInstall, type SFCWithInstall } from '../../utils'
import ColorPicker from './src/index.vue'

export * from './src'

export const EColorPicker: SFCWithInstall<typeof ColorPicker> = withInstall(ColorPicker)
