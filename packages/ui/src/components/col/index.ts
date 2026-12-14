import { withInstall, type SFCWithInstall } from '../../utils'
import Col from './src/index.vue'

export * from './src'

export const ECol: SFCWithInstall<typeof Col> = withInstall(Col)
