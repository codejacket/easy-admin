import type { Awaitable } from '@easy/types'

// 复制文本到剪贴板
export async function copy(value: string) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(value)
  } else {
    const tempTextarea = document.createElement('textarea')
    tempTextarea.value = value
    document.body.appendChild(tempTextarea)
    tempTextarea.select()
    document.execCommand('copy')
    document.body.removeChild(tempTextarea)
  }
}

export async function toggleWithTransition(options: {
  light: boolean
  triggerElement?: HTMLElement | null
  onToggle?: () => Awaitable<void>
}) {
  // 是否开启过渡动画
  const isAppearanceTransition =
    // @ts-expect-error
    document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches
  if (options.triggerElement && isAppearanceTransition) {
    const rect = options.triggerElement!.getBoundingClientRect()
    const x = rect.x + rect.width / 2
    const y = rect.y + rect.height / 2
    const r = Math.hypot(Math.max(window.innerWidth - x, x), Math.max(window.innerHeight - y, y))
    const clipPath = [`circle(0% at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]
    const transition = document.startViewTransition(options.onToggle)
    await transition.ready
    const animate = document.documentElement.animate(
      {
        clipPath: options.light ? [...clipPath].reverse() : clipPath,
      },
      {
        duration: 500,
        easing: 'ease-in-out',
        pseudoElement: options.light
          ? '::view-transition-old(root)'
          : '::view-transition-new(root)',
      },
    )
    animate.onfinish = () => transition.skipTransition()
  } else {
    await options.onToggle?.()
  }
}
