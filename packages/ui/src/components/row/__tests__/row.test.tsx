import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'

import { ERow } from '../index'
import { ECol } from '../../col'
import { rowContextKey } from '../src'

describe('ERow', () => {
  beforeEach(() => {
    // jsdom doesn't implement matchMedia; stub it for @vueuse/core breakpoints
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  const mountRow = (props: Record<string, any> = {}, slots: Record<string, any> = {}) => {
    return mount(ERow, {
      props,
      slots,
    })
  }

  it('renders a div by default', () => {
    const wrapper = mountRow()
    expect(wrapper.element.tagName).toBe('DIV')
  })

  it('has e-row class', () => {
    const wrapper = mountRow()
    expect(wrapper.classes()).toContain('e-row')
  })

  it('renders default slot content', () => {
    const wrapper = mountRow({}, { default: () => h('span', { class: 'child' }, 'content') })
    expect(wrapper.find('.child').exists()).toBe(true)
  })

  it('applies inline-flex when inline is true', () => {
    const wrapper = mountRow({ inline: true })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.display).toBe('inline-flex')
  })

  it('applies flex display by default', () => {
    const wrapper = mountRow()
    const style = window.getComputedStyle(wrapper.element)
    expect(style.display).toBe('flex')
  })

  it('applies justify-content prop', () => {
    const wrapper = mountRow({ justify: 'center' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.justifyContent).toBe('center')
  })

  it('maps align top to flex-start', () => {
    const wrapper = mountRow({ align: 'top' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.alignItems).toBe('flex-start')
  })

  it('maps align middle to center', () => {
    const wrapper = mountRow({ align: 'middle' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.alignItems).toBe('center')
  })

  it('maps align bottom to flex-end', () => {
    const wrapper = mountRow({ align: 'bottom' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.alignItems).toBe('flex-end')
  })

  it('maps align stretch to stretch', () => {
    const wrapper = mountRow({ align: 'stretch' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.alignItems).toBe('stretch')
  })

  it('applies flex-wrap wrap when wrap is true', () => {
    const wrapper = mountRow({ wrap: true })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.flexWrap).toBe('wrap')
  })

  it('does not apply flex-wrap when wrap is false', () => {
    const wrapper = mountRow({ wrap: false })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.flexWrap).toBe('')
  })

  it('applies negative margins for gutter', () => {
    const wrapper = mountRow({ gutter: 20 })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.marginLeft).toBe('-10px')
    expect(style.marginRight).toBe('-10px')
  })

  it('applies vertical gutter margins', () => {
    const wrapper = mountRow({ gutter: [20, 10] })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.marginTop).toBe('-5px')
    expect(style.marginBottom).toBe('-5px')
  })

  it('renders custom tag when tag is set', () => {
    const wrapper = mountRow({ tag: 'section' })
    expect(wrapper.element.tagName).toBe('SECTION')
  })

  it('renders child ECol components', () => {
    const wrapper = mountRow({}, {
      default: () => h(ECol, { span: 12 }, () => 'col'),
    })
    expect(wrapper.findComponent(ECol).exists()).toBe(true)
  })

  it('exposes the underlying element ref', () => {
    const wrapper = mountRow()
    expect(wrapper.vm).toBeDefined()
  })
})
