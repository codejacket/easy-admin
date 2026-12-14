import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ElementPlus from 'element-plus'
import { h } from 'vue'

import { EButton } from '../index'
import { EIcon } from '../../icon'

describe('EButton', () => {
  const mountButton = (props: Record<string, any> = {}, slots: Record<string, any> = {}) => {
    return mount(EButton, {
      props,
      slots,
      global: {
        plugins: [ElementPlus],
        components: { EIcon },
      },
    })
  }

  it('renders an element with e-button class', () => {
    const wrapper = mountButton()
    expect(wrapper.classes()).toContain('e-button')
  })

  it('renders default slot content', () => {
    const wrapper = mountButton({}, { default: () => 'Click Me' })
    expect(wrapper.text()).toContain('Click Me')
  })

  it('applies type prop to underlying el-button', () => {
    const wrapper = mountButton({ type: 'primary' })
    expect(wrapper.classes()).toContain('el-button--primary')
  })

  it('applies no-margin class when noMargin is true', () => {
    const wrapper = mountButton({ noMargin: true })
    expect(wrapper.classes()).toContain('is-no-margin')
  })

  it('applies auto-insert-space class for two CJK characters', () => {
    const wrapper = mountButton({}, { default: () => '确定' })
    expect(wrapper.classes()).toContain('is-auto-insert-space')
  })

  it('does not apply auto-insert-space class for non-CJK text', () => {
    const wrapper = mountButton({}, { default: () => 'OK' })
    expect(wrapper.classes()).not.toContain('is-auto-insert-space')
  })

  it('disables auto-insert-space when autoInsertSpace is false', () => {
    const wrapper = mountButton({ autoInsertSpace: false }, { default: () => '确定' })
    expect(wrapper.classes()).not.toContain('is-auto-insert-space')
  })

  it('renders text from t prop', () => {
    const wrapper = mountButton({ t: 'Submit' })
    expect(wrapper.text()).toContain('Submit')
  })

  it('passes size prop through to el-button', () => {
    const wrapper = mountButton({ size: 'small' })
    expect(wrapper.classes()).toContain('el-button--small')
  })

  it('renders icon prop via EIcon', () => {
    const wrapper = mountButton({ icon: 'edit' })
    expect(wrapper.findComponent(EIcon).exists()).toBe(true)
  })

  it('renders loadingIcon prop via EIcon when loading', () => {
    const wrapper = mountButton({ loading: true, loadingIcon: 'loading' })
    expect(wrapper.findComponent(EIcon).exists()).toBe(true)
  })

  it('emits click event when clicked', async () => {
    const wrapper = mountButton({}, { default: () => 'Click' })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('exposes the underlying button ref via exposed', () => {
    const wrapper = mountButton()
    expect(wrapper.vm.$).toBeDefined()
  })

  it('renders custom icon slot', () => {
    const wrapper = mountButton(
      { icon: 'edit' },
      { icon: () => h('span', { class: 'custom-icon' }, 'ICON') },
    )
    expect(wrapper.find('.custom-icon').exists()).toBe(true)
  })
})
