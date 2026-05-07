// 日期格式化
export function parseTime(date, pattern = '{y}-{m}-{d} {h}:{i}:{s}') {
  if (date instanceof Date) {
    const dateParts = {
      y: date.getFullYear(),
      m: (date.getMonth() + 1).toString().padStart(2, '0'),
      d: date.getDate().toString().padStart(2, '0'),
      h: date.getHours().toString().padStart(2, '0'),
      i: date.getMinutes().toString().padStart(2, '0'),
      s: date.getSeconds().toString().padStart(2, '0'),
      a: date.getDay(),
    }
    return pattern?.replace(/\{([ymdhisa])\}/g, (_, key) => dateParts[key])
  } else if (typeof date === 'string' || typeof date === 'number') {
    return parseTime(new Date(date), pattern)
  }
}
