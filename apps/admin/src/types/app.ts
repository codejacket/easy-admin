export type ApiDate = string | null

export interface BaseModel {
  gmtCreate: ApiDate
  gmtModified: ApiDate
}

export interface Option<V = any> {
  label: string
  value: V
}
