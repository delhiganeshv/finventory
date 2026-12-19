import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import PlaceholderView from '../../src/views/PlaceholderView.vue'

let matches = false
let listener: ((event: MediaQueryListEvent) => void) | undefined
const remove = vi.fn()

beforeEach(() => {
  localStorage.clear()
  matches = false
  listener = undefined
  remove.mockClear()
  vi.stubGlobal('matchMedia', vi.fn(() => ({
    matches,
    addEventListener: (_type: string, callback: typeof listener) => { listener = callback },
    removeEventListener: remove,
  })))
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  delete document.documentElement.dataset.bsTheme
})

it('follows the system by default, honours manual choices and restores system mode', async () => {
  matches = true
  const wrapper = mount(PlaceholderView)
  const select = wrapper.get('select')
  expect(document.documentElement.dataset.bsTheme).toBe('dark')
  await select.setValue('light')
  expect(document.documentElement.dataset.bsTheme).toBe('light')
  expect(localStorage.getItem('finventory.appearance')).toBe('light')
  listener?.({ matches: false } as MediaQueryListEvent)
  listener?.({ matches: true } as MediaQueryListEvent)
  await wrapper.vm.$nextTick()
  expect(document.documentElement.dataset.bsTheme).toBe('light')
  await select.setValue('system')
  expect(document.documentElement.dataset.bsTheme).toBe('dark')
  listener?.({ matches: false } as MediaQueryListEvent)
  await wrapper.vm.$nextTick()
  expect(document.documentElement.dataset.bsTheme).toBe('light')
  wrapper.unmount()
  expect(remove).toHaveBeenCalledWith('change', listener)
})

it('restores a valid saved appearance and falls back for invalid or blocked storage', async () => {
  localStorage.setItem('finventory.appearance', 'dark')
  const saved = mount(PlaceholderView)
  expect(document.documentElement.dataset.bsTheme).toBe('dark')
  saved.unmount()
  localStorage.setItem('finventory.appearance', 'invalid')
  const invalid = mount(PlaceholderView)
  expect(document.documentElement.dataset.bsTheme).toBe('light')
  invalid.unmount()
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  const blocked = mount(PlaceholderView)
  await blocked.get('select').setValue('dark')
  expect(document.documentElement.dataset.bsTheme).toBe('dark')
  blocked.unmount()
})
