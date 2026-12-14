import { withInstall, type SFCWithInstall } from '../../utils'
import VideoViewer from './src/index.vue'

export * from './src'

export const EVideoViewer: SFCWithInstall<typeof VideoViewer> = withInstall(VideoViewer)
