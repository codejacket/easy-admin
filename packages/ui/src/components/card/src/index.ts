export interface CardProps {
  title?: string
  titleIcon?: string
}

export interface CardSlots {
  title: () => any
  extra: () => any
  header: () => any
  default: () => any
  footer: () => any
}
