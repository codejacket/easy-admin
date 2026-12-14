import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { Icon as IconifyIcon } from '@iconify/vue'

import { EIcon } from '../index'

describe('EIcon', () => {
  const mountIcon = (props: Record<string, any> = {}) => {
    return mount(EIcon, {
      props,
    })
  }

  it('renders an icon with e-icon class', () => {
    const wrapper = mountIcon({ icon: 'edit' })
    expect(wrapper.classes()).toContain('e-icon')
  })

  it('renders Iconify Icon component', () => {
    const wrapper = mountIcon({ icon: 'edit' })
    expect(wrapper.findComponent(IconifyIcon).exists()).toBe(true)
  })

  it('normalizes plain string icon to "icons:" prefix when no colon', () => {
    const wrapper = mountIcon({ icon: 'edit' })
    const iconifyComp = wrapper.findComponent(IconifyIcon)
    expect(iconifyComp.props('icon')).toBe('icons:edit')
  })

  it('keeps icon as-is when colon prefix exists', () => {
    const wrapper = mountIcon({ icon: 'mdi:home' })
    const iconifyComp = wrapper.findComponent(IconifyIcon)
    expect(iconifyComp.props('icon')).toBe('mdi:home')
  })

  it('passes through object icon without modification', () => {
    const iconObj = { body: '<svg></svg>', width: 24, height: 24 }
    const wrapper = mountIcon({ icon: iconObj as any })
    const iconifyComp = wrapper.findComponent(IconifyIcon)
    expect(iconifyComp.props('icon')).toEqual(iconObj)
  })

  it('has inline-block display style', () => {
    const wrapper = mountIcon({ icon: 'edit' })
    const style = wrapper.attributes('style') || ''
    const computed = window.getComputedStyle(wrapper.element)
    expect(computed.display).toBe('inline-block')
  })

  it('has overflow hidden style', () => {
    const wrapper = mountIcon({ icon: 'edit' })
    const computed = window.getComputedStyle(wrapper.element)
    expect(computed.overflow).toBe('hidden')
  })

  it('updates normalized icon when prop changes', async () => {
    const wrapper = mountIcon({ icon: 'edit' })
    expect(wrapper.findComponent(IconifyIcon).props('icon')).toBe('icons:edit')
    await wrapper.setProps({ icon: 'mdi:home' })
    expect(wrapper.findComponent(IconifyIcon).props('icon')).toBe('mdi:home')
  })
})
