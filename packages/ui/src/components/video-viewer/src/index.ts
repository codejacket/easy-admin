import type { IconProps } from '../../icon'
import type { VideoProps } from '../../video/src'

export interface VideoViewerProps {
  urlList: string[] | VideoProps[]
  zIndex: number
  initialIndex?: number
  infinite?: boolean
  hideOnClickModal?: boolean
  teleported?: boolean
  closeOnPressEscape?: boolean
  zoomRate?: number
  minScale?: number
  maxScale?: number
}

export interface VideoViewerEmits {
  close: []
  rotate: [number]
  switch: [number]
}

export interface VideoViewerMode {
  name: string
  icon: IconProps['icon']
}

export type VideoViewerAction =
  | 'zoomIn'
  | 'zoomOut'
  | 'clockwise'
  | 'anticlockwise'
