import type { VNode } from 'vue'

export type RenderFunc = (props?: RendererItemProps) => RendererItem | RendererItem[]

export type RendererItemProps = any

export type RendererItemConfig = {
  name: string
  props?: Record<string, any>
  children?: RendererItem[]
}

export type RendererItem = VNode | RendererItemConfig | RenderFunc

export interface RendererProps {
  items: RendererItem
  itemProps: RendererItemProps
}
