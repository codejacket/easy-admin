export class Stack<T> {
  private items: T[] = []
  private readonly dedup: boolean
  private readonly maxSize?: number

  constructor(dedup = true, maxSize?: number) {
    this.maxSize = maxSize
    this.dedup = dedup
  }

  get size() {
    return this.items.length
  }

  toArray(): T[] {
    return [...this.items]
  }
  peek(): T | undefined {
    return this.items.at(-1)
  }
  pop(): T | undefined {
    return this.items.pop()
  }
  push(...items: T[]) {
    items.forEach((item) => {
      // 去重
      if (this.dedup) {
        const index = this.items.indexOf(item)
        if (index !== -1) {
          this.items.splice(index, 1)
        }
      }
      this.items.push(item)
      if (this.maxSize && this.items.length > this.maxSize) {
        this.items.splice(0, this.items.length - this.maxSize)
      }
    })
  }
  remove(...itemList: T[]) {
    this.items = this.items.filter((i) => !itemList.includes(i))
  }
  retain(itemList: T[]) {
    this.items = this.items.filter((i) => itemList.includes(i))
  }
  clear() {
    this.items.length = 0
  }
}

export function createStack<T>(dedup = true, maxSize?: number) {
  return new Stack<T>(dedup, maxSize)
}
