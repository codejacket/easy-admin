import { colord, mixColor, fade, invert } from '@easy/utils'
import { merge } from 'lodash-es'
import { computed, watch, watchEffect } from 'vue'

export interface ThemePalette {
  primary: string
  success: string
  warning: string
  danger: string
  info: string
}

export interface LightDarkPair {
  light: string
  dark: string
}

export interface ThemeState {
  light: boolean
  gray?: boolean
  colorWeak?: boolean
  theme: ThemePalette
}

export interface ThemeClassNames {
  light: string
  dark: string
  gray: string
  colorWeak: string
}

export interface DynamicThemeFeatures {
  gray?: boolean
  colorWeak?: boolean
  theme?: boolean
}

export interface DynamicThemeOptions {
  styleId?: string
  baseColor?: Partial<LightDarkPair>
  className?: Partial<ThemeClassNames>
  features?: DynamicThemeFeatures
}

/** 生成主题色阶的系数（key 为 CSS 变量后缀，value 为混合比例） */
const COLOR_SHADES = {
  '': 1,
  '-dark-2': 1.2,
  '-light-3': 0.7,
  '-light-5': 0.5,
  '-light-7': 0.3,
  '-light-8': 0.2,
  '-light-9': 0.1,
} as const

const COLOR_TYPES = ['primary', 'success', 'info', 'warning', 'danger'] as const

type ColorType = typeof COLOR_TYPES[number]

const defaultOptions = {
  styleId: 'system-vars',
  baseColor: {
    light: '#ffffff',
    dark: '#0a0a0a',
  },
  className: {
    light: 'light',
    dark: 'dark',
    gray: 'gray',
    colorWeak: 'color-weak',
  },
  features: {
    gray: false,
    colorWeak: false,
    theme: true,
  }
}

export function useDynamicTheme(
  source: () => ThemeState,
  options?: DynamicThemeOptions
) {
  const state = computed(source)
  const opt = merge({}, defaultOptions, options)

  watch(() => state.value.light, (light) => {
    document.documentElement.className = light ? opt.className.light : opt.className.dark
  }, { immediate: true })

  if (opt.features.gray) {
    watch(() => state.value.gray, (gray) => {
      document.documentElement.classList.toggle(opt.className.gray, Boolean(gray))
    }, { immediate: true })
  }

  if (opt.features.colorWeak) {
    watch(() => state.value.colorWeak, (colorWeak) => {
      document.documentElement.classList.toggle(
        opt.className.colorWeak,
        Boolean(colorWeak),
      )
    }, { immediate: true })
  }

  if (opt.features.theme) {
    watchEffect(() => {
      const styleId = opt.styleId
      const content = createThemeCss(state.value.theme)
      const styleEl = document.querySelector(`#${styleId}`) || document.createElement('style')
      styleEl.id = styleId
      styleEl.textContent = content
      document.head.appendChild(styleEl)
    })
  }

  function createThemeCss(theme: ThemeState['theme']) {
    const primaryHsl = colord(theme.primary).toHsl()
    const lightStyles = COLOR_TYPES.flatMap(type => {
      return createCssVars(theme[type as keyof typeof theme], opt.baseColor.light, type)
    })
    const darkStyles = COLOR_TYPES.flatMap(type => {
      return createCssVars(theme[type as keyof typeof theme], opt.baseColor.dark, type)
    })
    return `
      html {
          --el-color-primary-h: ${primaryHsl.h};
          --el-color-primary-s: ${primaryHsl.s};
          --el-color-primary-l: ${primaryHsl.l};
      }
      html.${opt.className.light} {
          --light: 1;
          ${lightStyles.join(';')}
      }
      html.${opt.className.dark} {
          --light: 0;
          ${darkStyles.join(';')}
      }
    `
  }

  function createCssVars(color: string, baseColor: string, type: ColorType) {
    return Object.entries(COLOR_SHADES).map(([shade, ratio]) => {
      const value =
        ratio > 1
          ? mixColor(fade(invert(baseColor), ratio - 1), color)
          : mixColor(fade(color, ratio), baseColor)
      return `--el-color-${type}${shade}: ${value.toHslString()}`
    })
  }
}
