import type { InjectionKey, Ref } from 'vue'

export const tableContextKey: InjectionKey<TableContext> = Symbol('tableContextKey')

export interface TableColumn {
  columnKey: string
  hidden?: boolean
  meta?: any
  type?: string
}

export interface TableContext {
  columns: Ref<TableColumn[]>
}

export interface TableProps<T> {
  data?: T[]
  columns?: any[]
  dragOptions?: object
}
