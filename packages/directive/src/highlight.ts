import hljs from 'highlight.js'
import type { DirectiveBinding } from 'vue'

function render(el: HTMLElement, binding: DirectiveBinding) {
  Array.from(el.querySelectorAll('pre code')).forEach(target => {
    if (binding.value) {
      target.textContent = binding.value
    }
    hljs.highlightBlock(target as HTMLElement)
  })
}

export default {
  mounted: render,
  updated: render,
}
