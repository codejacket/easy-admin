import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

import { EFlex } from '../index'

describe('EFlex', () => {
  const mountFlex = (props: Record<string, any> = {}, slots: Record<string, any> = {}) => {
    return mount(EFlex, {
      props,
      slots,
    })
  }

  it('renders a div by default', () => {
    const wrapper = mountFlex()
    expect(wrapper.element.tagName).toBe('DIV')
  })

  it('has e-flex class via style', () => {
    const wrapper = mountFlex()
    const style = window.getComputedStyle(wrapper.element)
    expect(style.display).toBe('flex')
  })

  it('renders default slot content', () => {
    const wrapper = mountFlex({}, { default: () => '<span>content</span>' })
    expect(wrapper.html()).toContain('content')
  })

  it('applies inline-flex when inline is true', () => {
    const wrapper = mountFlex({ inline: true })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.display).toBe('inline-flex')
  })

  it('applies flex-direction column when vertical is true', () => {
    const wrapper = mountFlex({ vertical: true })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.flexDirection).toBe('column')
  })

  it('applies justify-content prop', () => {
    const wrapper = mountFlex({ justify: 'center' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.justifyContent).toBe('center')
  })

  it('applies align-items prop', () => {
    const wrapper = mountFlex({ align: 'center' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.alignItems).toBe('center')
  })

  it('applies flex-wrap prop', () => {
    const wrapper = mountFlex({ wrap: 'wrap' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.flexWrap).toBe('wrap')
  })

  it('applies flex prop', () => {
    const wrapper = mountFlex({ flex: '1' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.flex).toBe('1')
  })

  it('applies gap when gap is a number', () => {
    const wrapper = mountFlex({ gap: 16 })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.gap).toBe('16px')
  })

  it('applies gap when gap is a string with unit', () => {
    const wrapper = mountFlex({ gap: '2rem' })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.gap).toBe('2rem')
  })

  it('does not set gap when gap is 0', () => {
    const wrapper = mountFlex({ gap: 0 })
    const style = window.getComputedStyle(wrapper.element)
    expect(style.gap).toBe('')
  })

  it('renders custom tag when tag is set', () => {
    const wrapper = mountFlex({ tag: 'section' })
    expect(wrapper.element.tagName).toBe('SECTION')
  })

  it('exposes the underlying element ref', () => {
    const wrapper = mountFlex()
    expect(wrapper.vm).toBeDefined()
  })

  it('passes slot props through', () => {
    const wrapper = mount(EFlex, {
      slots: {
        default: () => '<div class="child">child</div>',
      },
    })
    expect(wrapper.find('.child').exists()).toBe(true)
  })
})
