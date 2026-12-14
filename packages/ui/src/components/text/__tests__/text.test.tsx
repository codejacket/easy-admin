import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ElementPlus from 'element-plus'

import { EText } from '../index'
import type { TextEffect } from '../src'

describe('EText', () => {
  const mountText = (props: Record<string, any> = {}, slots: Record<string, any> = {}) => {
    return mount(EText, {
      props,
      slots,
      attrs: props.type ? { type: props.type } : {},
      global: {
        plugins: [ElementPlus],
      },
    })
  }

  it('renders an el-text element', () => {
    const wrapper = mountText({}, { default: () => 'Hello' })
    expect(wrapper.find('.el-text').exists()).toBe(true)
    expect(wrapper.text()).toContain('Hello')
  })

  it('renders default slot content', () => {
    const wrapper = mountText({}, { default: () => 'World' })
    expect(wrapper.text()).toContain('World')
  })

  it('does not apply effect class when effect is not set', () => {
    const wrapper = mountText({}, { default: () => 'Plain' })
    expect(wrapper.classes()).not.toContain('is-effect-text')
  })

  it('applies is-effect-text class when effect is truthy', () => {
    const wrapper = mountText({ effect: true }, { default: () => 'Effect' })
    expect(wrapper.classes()).toContain('is-effect-text')
  })

  it('applies is-shine-text class when effect has duration', () => {
    const effect: TextEffect = { from: '#fff', to: '#000', duration: 2 }
    const wrapper = mountText({ effect }, { default: () => 'Shine' })
    expect(wrapper.classes()).toContain('is-shine-text')
  })

  it('sets backgroundImage style when effect is a string', () => {
    const wrapper = mountText({ effect: 'linear-gradient(90deg, red, blue)' }, { default: () => 'X' })
    const style = wrapper.attributes('style') || ''
    expect(style).toContain('background-image')
  })

  it('sets backgroundColor and backgroundImage from effect object', () => {
    const effect: TextEffect = { from: '#ff0000', to: '#00ff00', rotate: '90deg' }
    const wrapper = mountText({ effect }, { default: () => 'X' })
    const style = wrapper.attributes('style') || ''
    expect(style).toContain('linear-gradient')
    expect(style).toContain('90deg')
  })

  it('converts numeric duration to seconds', () => {
    const effect: TextEffect = { from: '#fff', to: '#000', duration: 3 }
    const wrapper = mountText({ effect }, { default: () => 'X' })
    const style = wrapper.attributes('style') || ''
    expect(style).toContain('3s')
  })

  it('uses string duration as-is', () => {
    const effect: TextEffect = { from: '#fff', to: '#000', duration: '5s' }
    const wrapper = mountText({ effect }, { default: () => 'X' })
    const style = wrapper.attributes('style') || ''
    expect(style).toContain('5s')
  })

  it('defaults rotate to 252deg when not specified', () => {
    const effect: TextEffect = { from: '#fff', to: '#000' }
    const wrapper = mountText({ effect }, { default: () => 'X' })
    const style = wrapper.attributes('style') || ''
    expect(style).toContain('252deg')
  })

  it('applies is-effect-text class when effect is a non-empty string', () => {
    const wrapper = mountText({ effect: 'linear-gradient(90deg, red, blue)' }, { default: () => 'X' })
    expect(wrapper.classes()).toContain('is-effect-text')
  })

  it('does not crash when effect is false', () => {
    const wrapper = mountText({ effect: false }, { default: () => 'X' })
    expect(wrapper.classes()).not.toContain('is-effect-text')
  })
})
