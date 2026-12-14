import { withInstall, type SFCWithInstall } from '../../utils'
import Tag from './src/index.vue'

export * from './src'

export const ETag: SFCWithInstall<typeof Tag> = withInstall(Tag)
