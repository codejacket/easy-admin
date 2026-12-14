import { withInstall, type SFCWithInstall } from '../../utils'
import Video from './src/index.vue'

export * from './src'

export const EVideo: SFCWithInstall<typeof Video> = withInstall(Video)
