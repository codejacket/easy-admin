/// <reference types="vite/client" />

declare module 'virtual:iconify' {
  import type { IconifyJSON } from '@iconify/vue'
  const collections: IconifyJSON[]
  export default collections
}