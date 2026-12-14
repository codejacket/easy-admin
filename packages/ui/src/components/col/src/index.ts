export interface ColBase {
  span?: number | string
  offset?: number | string
  push?: number | string
  pull?: number | string
  order?: number | string
}

export interface ColProps extends ColBase {
  xs?: number | string | ColBase
  sm?: number | string | ColBase
  md?: number | string | ColBase
  lg?: number | string | ColBase
  xl?: number | string | ColBase
  tag?: string
}
