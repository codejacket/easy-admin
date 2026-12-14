import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

import { EForm } from '../index'

describe('EForm', () => {
  it('renders with name EForm', () => {
    const wrapper = mount(EForm)
    expect(wrapper.vm.$.type.name).toBe('EForm')
  })

  it('renders without errors', () => {
    const wrapper = mount(EForm)
    expect(wrapper.exists()).toBe(true)
  })

  it('has empty template', () => {
    const wrapper = mount(EForm)
    // The component renders nothing since the template is empty
    expect(wrapper.element.children.length).toBe(0)
  })

  it('accepts FormProps (empty interface)', () => {
    const wrapper = mount(EForm, {
      props: {},
    })
    expect(wrapper.vm).toBeDefined()
  })

  it('can be installed as Vue plugin', () => {
    expect(typeof EForm.install).toBe('function')
  })
})
