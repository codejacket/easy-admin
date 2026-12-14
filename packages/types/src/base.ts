export type { ReadonlyDeep } from 'type-fest'

export type Nilable<T> = T | null | undefined

export type Nullable<T> = T | null

export type Awaitable<T> = T | Promise<T>

export type Recordable<T> = Record<string, T>

export type Mutable<T> = { -readonly [K in keyof T]: T[K] }

export type KeysOfType<T, V> = keyof { [K in keyof T as T[K] extends V ? K : never]: any }

export type ElementOf<T> = T extends readonly (infer E)[] ? E : never

export type StrNum = string | number

export type Transformer<T = any, D = T> = (value: T) => Awaitable<D>
