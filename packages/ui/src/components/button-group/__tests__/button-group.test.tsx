import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ElementPlus from 'element-plus'
import { h, defineComponent, inject } from 'vue'

import { EButtonGroup } from '../index'
import { buttonGroupContextKey } from '../src'
import { EButton } from '../../button'

describe('EButtonGroup', () => {
  const mountGroup = (slots: Record<string, any> = {}, attrs: Record<string, any> = {}) => {
    return mount(EButtonGroup, {
      attrs,
      slots,
      global: {
        plugins: [ElementPlus],
        components: { EButton },
      },
    })
  }

  it('renders an el-button-group element', () => {
    const wrapper = mountGroup()
    expect(wrapper.find('.el-button-group').exists()).toBe(true)
  })

  it('renders default slot content', () => {
    const wrapper = mountGroup({ default: () => h(EButton, { type: 'primary' }, () => 'Btn') })
    expect(wrapper.findAllComponents(EButton).length).toBe(1)
    expect(wrapper.text()).toContain('Btn')
  })

  it('provides buttonGroupContextKey to children', () => {
    const Consumer = defineComponent({
      setup() {
        const ctx = inject(buttonGroupContextKey, {} as any)
        return () => h('div', { class: 'consumer' }, JSON.stringify(ctx?.type ?? ''))
      },
    })
    const wrapper = mount(EButtonGroup, {
      attrs: { type: 'success' },
      slots: {
        default: () => h(Consumer),
      },
      global: {
        plugins: [ElementPlus],
        components: { EButton },
      },
    })
    expect(wrapper.find('.consumer').exists()).toBe(true)
    expect(wrapper.find('.consumer').text()).toContain('success')
  })

  it('passes through type attribute to context', () => {
    const wrapper = mountGroup({}, { type: 'warning' })
    // attrs are provided via reactive context
    expect(wrapper.attributes('type')).toBe('warning')
  })

  it('renders multiple buttons in group', () => {
    const wrapper = mountGroup({
      default: () => [
        h(EButton, { key: '1' }, () => 'One'),
        h(EButton, { key: '2' }, () => 'Two'),
        h(EButton, { key: '3' }, () => 'Three'),
      ],
    })
    expect(wrapper.findAllComponents(EButton).length).toBe(3)
  })
})
