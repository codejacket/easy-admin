import { isNil } from 'lodash-es'
import qs from 'qs'

// 方法重载
export function overloadFn(...methods) {
  return function (...args) {
    for (let { types, method } of methods) {
      let ts = types?.split?.(' ') || types
      if (
        ts.length === args.length &&
        ts.every((type, i) => {
          let t = Object.prototype.toString.call(args[i])
          return type === 'any' || type === t.slice(8, -1).toLowerCase()
        })
      ) {
        return method(...args)
      }
    }
  }
}

export function eq(val1, val2) {
  return `${val1}` === `${val2}`
}

export function getNextId(list, idKey = 'id') {
  return (list.length > 0 ? Math.max(...list.map(item => item[idKey])) : 0) + 1
}

export function filterByQuery(list, query, config) {
  if (query === undefined) return list
  return list.filter(item => {
    return Object.entries(config).every(([prop, type]) => {
      let iv = item?.[prop]
      let qv = query?.[prop]
      if (isNil(qv) || qv === '') return true
      switch (type) {
        case 'eq':
          return eq(iv, qv)
        case 'like':
          return iv.includes(qv)
        case 'between':
          return new Date(iv) >= new Date(qv[0]) && new Date(iv) <= new Date(qv[1])
        case 'in':
          return qv.includes(iv)
        default:
          if (typeof type === 'function') {
            return type(iv, qv)
          }
      }
    })
  })
}

export function toPage(list, options, config = {}) {
  let {
    currentPage = 1,
    pageSize = 10,
    isAsc = true,
    sortBy = 'createTime',
    query,
  } = qs.parse(options, { comma: true })
  let filterList = filterByQuery(list, query, config)
  return {
    total: filterList.length,
    list: filterList
      .sort((a, b) => {
        return (new Date(a[sortBy]) - new Date(b[sortBy])) * (isAsc ? 1 : -1)
      })
      .slice((currentPage - 1) * pageSize, currentPage * pageSize),
  }
}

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
