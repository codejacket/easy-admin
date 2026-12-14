import 'katex'
import renderMathInElement from 'katex/contrib/auto-render/auto-render.js'
import 'katex/dist/katex.min.css'
import type { DirectiveBinding } from 'vue'

function render(el: HTMLElement, binding: DirectiveBinding) {
  renderMathInElement(
    el,
    Object.assign(binding.value?.options || {}, {
      errorCallback() { },
      throwOnError: false,
      delimiters: [
        { left: '$', right: '$', display: false },
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
      ],
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'code', 'option'],
    }),
  )
}

export default {
  mounted: render,
  updated: render,
}