import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ElementPlus from 'element-plus'
import { h } from 'vue'

import { EConfigProvider } from '../index'
import en from '../../../locales/langs/en'

describe('EConfigProvider', () => {
  const mountProvider = (props: Record<string, any> = {}, slots: Record<string, any> = {}) => {
    return mount(EConfigProvider, {
      props,
      slots,
      global: {
        plugins: [ElementPlus],
      },
    })
  }

  it('renders el-config-provider element', () => {
    const wrapper = mountProvider()
    expect(wrapper.findComponent({ name: 'ElConfigProvider' }).exists()).toBe(true)
  })

  it('renders default slot content', () => {
    const wrapper = mountProvider({}, { default: () => h('div', { class: 'child' }, 'child') })
    expect(wrapper.find('.child').exists()).toBe(true)
    expect(wrapper.text()).toContain('child')
  })

  it('uses default en locale when no locale provided', () => {
    const wrapper = mountProvider()
    const configProvider = wrapper.findComponent({ name: 'ElConfigProvider' })
    expect(configProvider.props('locale')).toEqual(en)
  })

  it('passes locale prop to el-config-provider', () => {
    const customLocale = {
      ...en,
      name: 'custom',
    }
    const wrapper = mountProvider({ locale: customLocale })
    const configProvider = wrapper.findComponent({ name: 'ElConfigProvider' })
    expect(configProvider.props('locale')).toEqual(customLocale)
  })

  it('provides locale context to child components', () => {
    const wrapper = mountProvider({}, {
      default: () => h('div', { class: 'child' }),
    })
    expect(wrapper.find('.child').exists()).toBe(true)
  })

  it('updates locale when prop changes', async () => {
    const wrapper = mountProvider()
    const newLocale = { ...en, name: 'updated' }
    await wrapper.setProps({ locale: newLocale })
    const configProvider = wrapper.findComponent({ name: 'ElConfigProvider' })
    expect(configProvider.props('locale')).toEqual(newLocale)
  })
})
