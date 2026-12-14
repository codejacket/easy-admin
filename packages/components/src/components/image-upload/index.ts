import type { CSSProperties } from 'vue'

export interface ImageUploadProps {
  width?: number | string
  height?: number | string
  fit?: CSSProperties['objectFit']
  shape?: string
}