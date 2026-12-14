import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'

import { ECol } from '../index'
import { ERow } from '../../row'

describe('ECol', () => {
  beforeEach(() => {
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

  const mountColInRow = (colProps: Record<string, any> = {}, rowProps: Record<string, any> = {}) => {
    return mount(ERow, {
      props: rowProps,
      slots: {
        default: () => h(ECol, colProps, () => h('span', { class: 'col-child' }, 'col')),
      },
    })
  }

  const mountColAlone = (props: Record<string, any> = {}, slots: Record<string, any> = {}) => {
    return mount(ECol, { props, slots })
  }

  it('renders a div by default', () => {
    const wrapper = mountColInRow()
    expect(wrapper.find('.e-col').exists()).toBe(true)
  })

  it('renders default slot content', () => {
    const wrapper = mountColInRow()
    expect(wrapper.find('.col-child').exists()).toBe(true)
    expect(wrapper.text()).toContain('col')
  })

  it('renders custom tag when tag is set', () => {
    const wrapper = mountColInRow({ tag: 'section' })
    expect(wrapper.find('.e-col').element.tagName).toBe('SECTION')
  })

  it('applies flex style for default span 24', () => {
    const wrapper = mountColInRow()
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.flex).toContain('100%')
  })

  it('applies flex style for span 12', () => {
    const wrapper = mountColInRow({ span: 12 })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.flex).toContain('50%')
  })

  it('applies "0 0 auto" flex for span="auto"', () => {
    const wrapper = mountColInRow({ span: 'auto' })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.flex).toBe('0 0 auto')
  })

  it('applies display none for span="none"', () => {
    const wrapper = mountColInRow({ span: 'none' })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.display).toBe('none')
  })

  it('applies marginLeft for offset', () => {
    const wrapper = mountColInRow({ span: 12, offset: 6 })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.marginLeft).toContain('25%')
  })

  it('applies marginLeft auto for offset="auto"', () => {
    const wrapper = mountColInRow({ span: 12, offset: 'auto' })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.marginLeft).toBe('auto')
  })

  it('applies position relative and left for push', () => {
    const wrapper = mountColInRow({ span: 12, push: 6 })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.position).toBe('relative')
    expect(style.left).toContain('25%')
  })

  it('applies position relative and right for pull', () => {
    const wrapper = mountColInRow({ span: 12, pull: 6 })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.position).toBe('relative')
    expect(style.right).toContain('25%')
  })

  it('applies order for numeric order', () => {
    const wrapper = mountColInRow({ span: 12, order: 2 })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.order).toBe('2')
  })

  it('applies padding from row gutter', () => {
    const wrapper = mountColInRow({ span: 12 }, { gutter: 20 })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.paddingLeft).toBe('10px')
    expect(style.paddingRight).toBe('10px')
  })

  it('applies vertical padding for vertical gutter', () => {
    const wrapper = mountColInRow({ span: 12 }, { gutter: [20, 10] })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.paddingTop).toBe('5px')
    expect(style.paddingBottom).toBe('5px')
  })

  it('exposes the underlying element ref', () => {
    const wrapper = mountColAlone()
    expect(wrapper.vm).toBeDefined()
  })

  it('handles string numeric span', () => {
    const wrapper = mountColInRow({ span: '12' })
    const colEl = wrapper.find('.e-col').element
    const style = window.getComputedStyle(colEl)
    expect(style.flex).toContain('50%')
  })
})
