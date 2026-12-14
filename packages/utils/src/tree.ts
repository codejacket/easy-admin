interface TreeUtilConfig {
  idKey: string
  parentIdKey: string
  childrenKey: string
  orderKey: string
  hasChildKey: string
}

type TreePredicate<T = Record<string, unknown>> = (node: T) => boolean

type TreeTransform<T = Record<string, any>, R = Record<string, any>> = (node: T, parentNodes: T[]) => R

const defaultConfig: TreeUtilConfig = {
  idKey: 'id',
  parentIdKey: 'parentId',
  childrenKey: 'children',
  orderKey: 'order',
  hasChildKey: 'hasChild',
}

export class TreeUtil {
  public config: TreeUtilConfig
  constructor(config: Partial<TreeUtilConfig> = {}) {
    this.config = { ...defaultConfig, ...config }
  }
  // 遍历树
  forEach<T extends Record<string, any>>(
    tree: T[],
    callback: (node: T, parentNodes: T[]) => void,
    parentNodes: T[] = []
  ): void {
    const { childrenKey } = this.config
    tree.forEach(node => {
      callback(node, parentNodes)
      const children = node[childrenKey] as T[] | undefined
      if (children) {
        this.forEach(children, callback, parentNodes.concat(node))
      }
    })
  }
  // 映射树
  map<
    T extends Record<string, any>,
    R extends Record<string, any>
  >(
    tree: T[],
    transform: TreeTransform<T, R>,
    parentNodes: T[] = []
  ): R[] {
    const { childrenKey } = this.config
    return tree.map(node => {
      const newNode = transform(node, parentNodes)
      const children = node[childrenKey] as T[] | undefined
      if (children) {
        ; (newNode as Record<string, any>)[childrenKey] = this.map(
          children,
          transform,
          parentNodes.concat(node)
        )
      }
      return newNode
    })
  }
  // 查找树中的节点
  find<T extends Record<string, any>>(
    tree: T[],
    predicate: TreePredicate<T>
  ): T | undefined {
    const { childrenKey } = this.config
    for (const node of tree) {
      if (predicate(node)) {
        return node
      }
      const children = node[childrenKey] as T[] | undefined
      if (children) {
        const result = this.find(children, predicate)
        if (result) {
          return result
        }
      }
    }
  }
  // 过滤树
  filter<T extends Record<string, any>>(tree: T[], predicate: TreePredicate<T>): T[] {
    const { childrenKey } = this.config
    const result: T[] = []
    for (const node of tree) {
      // 递归过滤子节点
      const children = node[childrenKey]
      const filteredChildren = children ? this.filter(children, predicate) : []
      if (predicate(node)) {
        const cloneNode = { ...node } as Record<string, any>
        if (children) {
          cloneNode[childrenKey] = filteredChildren
        } else {
          delete cloneNode[childrenKey]
        }
        result.push(cloneNode as T)
      }
    }
    return result
  }
  // 遍历树并累积结果
  reduce<T extends Record<string, any>, A>(
    tree: T[],
    callback: (acc: A, node: T, index: number, siblings: T[]) => unknown,
    initialValue: A
  ): A {
    const { childrenKey } = this.config
    tree.forEach((node, index) => {
      let res = callback(initialValue, node, index, tree)
      let children = node[childrenKey]
      if (res !== false && Array.isArray(children)) {
        this.reduce(children, callback, initialValue)
      }
    })
    return initialValue
  }
  // 树转数组
  treeToArray<
    T extends Record<string, any>,
    R extends Record<string, any> = T
  >(
    tree: T[],
    transform?: TreeTransform<T, R>
  ): R[] {
    const { idKey, parentIdKey, childrenKey, hasChildKey, orderKey } = this.config
    const array: R[] = []
    function traverse(node: T, parentNodes: T[], order: number) {
      const newNode = {
        ...node,
        [parentIdKey]: parentNodes.at(-1)?.[idKey],
        [orderKey]: order,
        [hasChildKey]: Array.isArray(node[childrenKey]),
      }
      delete newNode[childrenKey]
      const result = transform?.(newNode, [...parentNodes]) ?? newNode as unknown as R
      array.push(result)
      const children = node[childrenKey] as T[] | undefined
      children?.forEach((child, index) => traverse(child, [...parentNodes, node], index + 1))
    }
    tree.forEach((node, index) => traverse(node, [], index + 1))
    return array
  }
  // 数组转树
  arrayToTree<
    T extends Record<string, any>,
    R extends Record<string, any>
  >(array: T[], transform?: TreeTransform<T, R>): R[] {
    const { idKey, parentIdKey, childrenKey, orderKey, hasChildKey } = this.config
    const tree: R[] = []
    const map = new Map<string | number, R>()
    // 1 创建所有节点的映射
    for (const item of array) {
      const id = item[idKey]
      if (id !== void 0 && id !== null) {
        map.set(id, { ...item } as unknown as R)
      }
    }
    // 2. 构建父子关系
    for (const [_, node] of map) {
      if (node && map.has(node[parentIdKey])) {
        const parent = map.get(node[parentIdKey]) as Record<string, any>
        parent[childrenKey] ||= []
        parent[childrenKey].push(node)
      } else if (node) {
        tree.push(node)
      }
    }
    // 3. 递归处理节点：排序 + 转换
    function processNode(node: R, parentNodes: R[] = []): R {
      // 3.1 子节点排序
      if (Array.isArray(node[childrenKey])) {
        node[childrenKey].sort((a, b) => (a[orderKey] || 0) - (b[orderKey] || 0))
          ; (node as Record<string, any>)[childrenKey] = node[childrenKey].map(child => processNode(child, parentNodes.concat(node)))
      }
      // 3.2 处理 hasChild 标记
      if (node[hasChildKey] && !node[childrenKey]) {
        ; (node as Record<string, any>)[childrenKey] = []
      }
      // 3.3 应用转换
      return transform?.(node as unknown as T, parentNodes as unknown as T[]) ?? node
    }
    // 4. 根节点排序
    return tree
      .map(node => processNode(node, []))
      .toSorted((a, b) => (a[orderKey] || 0) - (b[orderKey] || 0))
  }
}

// 遍历树
export function forEachTree<T extends Record<string, any>>(
  tree: T[],
  callback: (node: T, parentNodes: T[]) => void,
  config?: Partial<TreeUtilConfig>
): void {
  new TreeUtil(config).forEach(tree, callback)
}

// 查找树中的节点
export function findNode<T extends Record<string, any>>(
  tree: T[],
  predicate: TreePredicate<T>,
  config?: Partial<TreeUtilConfig>
): T | undefined {
  return new TreeUtil(config).find(tree, predicate)
}

// 过滤树
export function filterTree<T extends Record<string, any>>(
  tree: T[],
  predicate: TreePredicate<T>,
  config?: Partial<TreeUtilConfig>
): T[] {
  return new TreeUtil(config).filter(tree, predicate)
}

// 映射树
export function mapTree<T extends Record<string, any>, R extends Record<string, any>>(
  tree: T[],
  transform: TreeTransform<T, R>,
  config?: Partial<TreeUtilConfig>
): R[] {
  return new TreeUtil(config).map(tree, transform)
}

// 遍历树并累积结果
export function reduceTree<T extends Record<string, any>, A>(
  tree: T[],
  callback: (acc: A, node: T, index: number, siblings: T[]) => unknown,
  acc: A,
  config?: Partial<TreeUtilConfig>
): A {
  return new TreeUtil(config).reduce(tree, callback, acc)
}

// 树转数组
export function treeToArray<
  T extends Record<string, any>,
  R extends Record<string, any> = T
>(
  tree: T[],
  transform?: TreeTransform<T, R>,
  config?: Partial<TreeUtilConfig>
): R[] {
  return new TreeUtil(config).treeToArray(tree, transform)
}

// 数组转树
export function arrayToTree<
  T extends Record<string, any>,
  R extends Record<string, any> = T
>(
  array: T[],
  transform?: TreeTransform<T, R>,
  config?: Partial<TreeUtilConfig>
): R[] {
  return new TreeUtil(config).arrayToTree(array, transform)
}
