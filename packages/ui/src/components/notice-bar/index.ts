import { withInstall, type SFCWithInstall } from '../../utils'
import NoticeBar from './src/index.vue'

export * from './src'

export const ENoticeBar: SFCWithInstall<typeof NoticeBar> = withInstall(NoticeBar)
