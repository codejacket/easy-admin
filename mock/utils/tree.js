// 树转数组
export function treeToArray(tree) {
  let array = []
  let childrenKey = 'children'
  let idCounter = 1
  function traverse(node, parentNodes, order) {
    node.menuId = idCounter++
    let newNode = {
      ...node,
      parentId: parentNodes.at(-1)?.menuId || 0,
      order,
      hasChild: childrenKey in node,
    }
    delete newNode[childrenKey]
    array.push(newNode)
    node[childrenKey]?.forEach((child, index) => traverse(child, [...parentNodes, node], index + 1))
  }
  tree.forEach((node, index) => traverse(node, [], index + 1))
  return array
}