import { withInstall, type SFCWithInstall } from '../../utils'
import ColorPickerPanel from './src/index.vue'

export * from './src'

export const EColorPickerPanel: SFCWithInstall<typeof ColorPickerPanel> = withInstall(ColorPickerPanel)
