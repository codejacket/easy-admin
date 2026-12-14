export interface VideoProps {
  src: string
  poster: string
  duration: string | number
  onClick: (event: PointerEvent) => void
  readonly?: boolean
  posterProps: Record<string, any>
  iconProps: Record<string, any>
}
