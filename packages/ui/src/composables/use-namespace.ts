import { useNamespace as useElNamespace } from 'element-plus'
import { computed } from 'vue'

export function useNamespace(block: string) {
  return useElNamespace(block, computed(() => 'e'))
}

// b() => el-button
// e(el) => el-button__{el}
// m(mod) => el-button--{mod}
// be(bSuffix, el) => el-button-{bSuffix}__{el}
// em(el, mod) => el-button__{el}--{mod}
// bm(bSuffix, mod) => el-button-{bSuffix}--{mod}
// bem(bSuffix, el, mod) => el-button-{bSuffix}__{el}--{mod}
// is(name, state?) => is-{name}
