export interface TableColumnProps<T> {
  hidden?: boolean
  formatter?: (row: T) => any
  meta?: any
  type?: string
}
