import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

import { EFormItem } from '../index'

describe('EFormItem', () => {
  it('renders with name EFormItem', () => {
    const wrapper = mount(EFormItem)
    expect(wrapper.vm.$.type.name).toBe('EFormItem')
  })

  it('renders without errors', () => {
    const wrapper = mount(EFormItem)
    expect(wrapper.exists()).toBe(true)
  })

  it('has empty template', () => {
    const wrapper = mount(EFormItem)
    expect(wrapper.element.children.length).toBe(0)
  })

  it('accepts FormItemProps (empty interface)', () => {
    const wrapper = mount(EFormItem, {
      props: {},
    })
    expect(wrapper.vm).toBeDefined()
  })

  it('can be installed as Vue plugin', () => {
    expect(typeof EFormItem.install).toBe('function')
  })
})
