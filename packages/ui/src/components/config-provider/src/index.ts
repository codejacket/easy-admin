import type { IconifyJSON } from '@iconify/vue'

import type { Language } from '../../../composables/use-locale'

export interface ConfigProviderProps {
  locale?: Language
  icons?: IconifyJSON[]
}
