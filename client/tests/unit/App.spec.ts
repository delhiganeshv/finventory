import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import App from '../../src/App.vue'
import router from '../../src/router'
import PlaceholderView from '../../src/views/PlaceholderView.vue'

it('identifies the client and its status in the main landmark', () => {
  const wrapper = mount(PlaceholderView)
  const main = wrapper.get('main')
  expect(main.get('h1').text()).toBe('Finventory')
  expect(main.get('p').text()).toBe('The client is running.')
  wrapper.unmount()
})

it('renders the placeholder through the application router on initial load', async () => {
  const wrapper = mount(App, { global: { plugins: [router] } })
  await router.isReady()
  expect(router.currentRoute.value.path).toBe('/')
  expect(wrapper.getComponent(PlaceholderView).isVisible()).toBe(true)
  wrapper.unmount()
})
